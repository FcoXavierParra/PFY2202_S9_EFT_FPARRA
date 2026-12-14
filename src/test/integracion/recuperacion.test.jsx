import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse, graphql } from "msw";
import { MemoryRouter } from "react-router";
import { Provider } from "react-redux";
import { ApolloProvider } from "@apollo/client/react";
import { servidor } from "../setup";
import { crearStore } from "../../store";
import AppRoutes from "../../routes/AppRoutes";
import { clienteGraphQL } from "../../api/graphql/apolloClient";
import { cambiarEscenario } from "../../mocks/simulacion";

// Recuperación tras fallas: el visitante ve el error, pulsa "Reintentar" y la página se completa
const renderizar = (ruta) =>
  render(
    <Provider store={crearStore()}>
      <ApolloProvider client={clienteGraphQL}>
        <MemoryRouter initialEntries={[ruta]}>
          <AppRoutes />
        </MemoryRouter>
      </ApolloProvider>
    </Provider>
  );

describe("recuperación tras fallas", () => {
  it("un error del servidor en el listado de libros se recupera con Reintentar", async () => {
    const user = userEvent.setup();
    cambiarEscenario("error500");
    renderizar("/libros?genero=novela");

    expect(await screen.findByText("El servidor no está disponible")).toBeInTheDocument();

    cambiarEscenario("normal");
    await user.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(await screen.findByRole("heading", { name: "Cien años de soledad" })).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("un error de red en la ficha de usuario se recupera con Reintentar", async () => {
    const user = userEvent.setup();
    cambiarEscenario("sinConexion");
    renderizar("/usuarios/u1");

    expect(await screen.findByText("Sin conexión con el servidor")).toBeInTheDocument();

    cambiarEscenario("normal");
    await user.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(await screen.findByRole("heading", { name: "Camila Rojas" })).toBeInTheDocument();
  });

  it("un error GraphQL al filtrar muestra el mensaje con Reintentar", async () => {
    servidor.use(
      graphql.query("LibrosPorGenero", () =>
        HttpResponse.json({ data: null, errors: [{ message: "Falla de prueba" }] })
      )
    );
    renderizar("/libros?genero=novela");

    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos completar la solicitud");
    expect(screen.getByRole("button", { name: "Reintentar" })).toBeInTheDocument();
  });

  it("un usuario inexistente muestra que no se encontró, sin botón de reintentar", async () => {
    servidor.use(http.get("/api/usuarios/:id", () => HttpResponse.json({ mensaje: "No existe" }, { status: 404 })));
    renderizar("/usuarios/u-no-existe");

    expect(await screen.findByText("No encontramos lo que buscas")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Reintentar" })).not.toBeInTheDocument();
  });
});
