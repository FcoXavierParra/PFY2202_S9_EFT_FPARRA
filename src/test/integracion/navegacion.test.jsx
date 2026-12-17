import React from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { graphql, HttpResponse } from "msw";
import { servidor } from "../setup";
import { Provider } from "react-redux";
import { ApolloProvider } from "@apollo/client/react";
import { crearStore } from "../../store";
import AppRoutes from "../../routes/AppRoutes";
import { clienteGraphQL } from "../../api/graphql/apolloClient";

// Navegación y filtros de la biblioteca: menú, filtro por género (URL + Redux), ficha de usuario
function UbicacionActual() {
  const { pathname, search } = useLocation();
  return <p data-testid="ubicacion">{pathname + search}</p>;
}

const renderizar = (ruta, tienda = crearStore()) =>
  render(
    <Provider store={tienda}>
      <ApolloProvider client={clienteGraphQL}>
        <MemoryRouter initialEntries={[ruta]}>
          <AppRoutes />
          <Routes>
            <Route path="*" element={<UbicacionActual />} />
          </Routes>
        </MemoryRouter>
      </ApolloProvider>
    </Provider>
  );

describe("navegación de la biblioteca", () => {
  it("la entrada directa muestra la página de inicio, sin login, con accesos a las secciones", async () => {
    const user = userEvent.setup();
    renderizar("/");
    expect(await screen.findByRole("heading", { level: 2, name: "Lecturas para Todos" })).toBeInTheDocument();
    expect(screen.getByTestId("ubicacion")).toHaveTextContent(/^\/$/);

    await user.click(screen.getByRole("link", { name: /Libros por género/ }));
    expect(await screen.findByRole("heading", { level: 2, name: "Libros por género" })).toBeInTheDocument();
    expect(screen.getByTestId("ubicacion")).toHaveTextContent("/libros");
  });

  it("el menú lleva a usuarios y permite volver a libros", async () => {
    const user = userEvent.setup();
    renderizar("/libros");
    await screen.findByRole("heading", { name: "Libros por género" });

    const menu = screen.getByRole("navigation", { name: "Navegación principal" });
    await user.click(within(menu).getByRole("link", { name: "Usuarios" }));
    expect(await screen.findByRole("heading", { name: "Usuarios" })).toBeInTheDocument();

    await user.click(within(menu).getByRole("link", { name: "Libros" }));
    expect(await screen.findByRole("heading", { name: "Libros por género" })).toBeInTheDocument();
  });

  it("una ruta inexistente muestra la página de no encontrado", async () => {
    renderizar("/ruta-que-no-existe");
    expect(await screen.findByRole("heading", { level: 2 })).toBeInTheDocument();
  });
});

describe("filtro por género", () => {
  it("muestra máximo 10 libros del género novela (son 12 en el mock)", async () => {
    renderizar("/libros?genero=novela");
    const lista = await screen.findAllByRole("article");
    expect(lista).toHaveLength(10);
    expect(screen.getByText("Mostrando 1–10 de 12 libros de Novela.")).toBeInTheDocument();
  });

  it("al cambiar el género se actualiza la URL, el listado y el estado Redux", async () => {
    const user = userEvent.setup();
    const tienda = crearStore();
    renderizar("/libros?genero=novela", tienda);
    await screen.findAllByRole("article");

    await user.selectOptions(screen.getByLabelText("Género"), "ciencia");

    expect(await screen.findByRole("heading", { name: "Cosmos" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(10);
    expect(screen.getByTestId("ubicacion")).toHaveTextContent("?genero=ciencia");
    expect(tienda.getState().filtros.genero).toBe("ciencia");
  });

  it("solo disponibles oculta los libros sin copias y el límite se aplica sobre los disponibles", async () => {
    const user = userEvent.setup();
    const tienda = crearStore();
    renderizar("/libros?genero=novela", tienda);
    expect(await screen.findByRole("heading", { name: "Ficciones" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(10);

    await user.click(screen.getByLabelText("Solo con copias disponibles"));

    // La lista nueva llega por GraphQL después del clic: se espera a que reemplace a la anterior
    await waitFor(() => expect(screen.queryByRole("heading", { name: "Ficciones" })).not.toBeInTheDocument());
    expect(await screen.findByText("Mostrando 1–10 de 11 libros de Novela con copias disponibles.")).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(10);
    expect(tienda.getState().filtros.soloDisponibles).toBe(true);
  });

  it("un género sin libros disponibles muestra un mensaje específico", async () => {
    const user = userEvent.setup();
    servidor.use(
      graphql.query("LibrosPorGenero", () => HttpResponse.json({ data: { libros: [] } }))
    );
    renderizar("/libros?genero=historia");
    await user.click(screen.getByLabelText("Solo con copias disponibles"));
    expect(await screen.findByText("No hay libros con copias disponibles en el género Historia.")).toBeInTheDocument();
  });

  it("el botón Siguiente muestra la segunda página, con los libros 11 y 12", async () => {
    const user = userEvent.setup();
    renderizar("/libros?genero=novela");
    await screen.findAllByRole("article");

    await user.click(screen.getByRole("button", { name: "Siguiente →" }));

    expect(await screen.findByText("Mostrando 11–12 de 12 libros de Novela.")).toBeInTheDocument();
    expect(screen.getByText("Página 2 de 2")).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Siguiente →" })).toBeDisabled();
  });

  it("la búsqueda por autor, sin tildes ni mayúsculas, filtra dentro del género", async () => {
    const user = userEvent.setup();
    renderizar("/libros?genero=novela");
    await screen.findAllByRole("article");

    await user.type(screen.getByLabelText("Buscar por título o autor"), "garcia marquez");

    expect(await screen.findByText(/Mostrando 3 libros de Novela que coinciden con "garcia marquez"\./)).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.queryByRole("heading", { name: "Ficciones" })).not.toBeInTheDocument();
  });

  it("una búsqueda sin coincidencias muestra un mensaje con el texto buscado", async () => {
    const user = userEvent.setup();
    renderizar("/libros?genero=novela");
    await screen.findAllByRole("article");

    await user.type(screen.getByLabelText("Buscar por título o autor"), "zzzz");

    expect(await screen.findByText('No hay libros que coincidan con "zzzz" en el género Novela.')).toBeInTheDocument();
  });

  it("un género en la URL tiene prioridad sobre el guardado en Redux", async () => {
    const tienda = crearStore();
    tienda.dispatch({ type: "filtros/elegirGenero", payload: "ciencia" });
    renderizar("/libros?genero=historia", tienda);
    expect(await screen.findByRole("heading", { name: "Sapiens" })).toBeInTheDocument();
  });

  it("muestra las copias disponibles y quién tiene una copia prestada", async () => {
    renderizar("/libros?genero=novela");
    const cien = (await screen.findByRole("heading", { name: "Cien años de soledad" })).closest("article");
    expect(within(cien).getByText("Disponibles").nextSibling).toHaveTextContent("1");
    expect(within(cien).getByText("Matías Soto")).toBeInTheDocument();
    expect(within(cien).getByText("Diego Fuentes")).toBeInTheDocument();
  });
});

describe("usuarios y préstamos", () => {
  it("la lista de usuarios lleva a la ficha con sus préstamos y guarda la selección", async () => {
    const user = userEvent.setup();
    const tienda = crearStore();
    renderizar("/usuarios", tienda);

    await user.click(await screen.findByRole("link", { name: /Camila Rojas/ }));

    expect(await screen.findByRole("heading", { name: "Camila Rojas" })).toBeInTheDocument();
    const tabla = screen.getByRole("table");
    expect(within(tabla).getByText("Cien años de soledad")).toBeInTheDocument();
    expect(within(tabla).getByText("En préstamo")).toBeInTheDocument();
    expect(tienda.getState().seleccion.usuarioId).toBe("u1");
  });

  it("un usuario sin préstamos muestra un mensaje, sin tabla", async () => {
    renderizar("/usuarios/u7");
    expect(await screen.findByRole("heading", { name: "Lucía Herrera" })).toBeInTheDocument();
    expect(screen.getByText("Este usuario no tiene préstamos registrados.")).toBeInTheDocument();
  });
});
