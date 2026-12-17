import { graphql, HttpResponse } from "msw";
import { servidor } from "../setup";
import { clienteGraphQL } from "../../api/graphql/apolloClient";
import { CONTAR_LIBROS, GENEROS, LIBROS_POR_GENERO } from "../../api/graphql/consultas";
import { LIMITE_LIBROS_POR_GENERO } from "../../utils/prestamos";

// Pruebas de la API GraphQL mock: géneros, libros por género con copias y usuarios en préstamo
const libros = (genero, limite) =>
  clienteGraphQL.query({ query: LIBROS_POR_GENERO, variables: { genero, limite }, fetchPolicy: "no-cache" });

describe("API GraphQL de la biblioteca", () => {
  it("lista los géneros disponibles", async () => {
    const { data } = await clienteGraphQL.query({ query: GENEROS, fetchPolicy: "no-cache" });
    expect(data.generos.map((g) => g.id)).toEqual(["novela", "ciencia", "historia"]);
  });

  it("entrega libros con copias prestadas, disponibles y usuarios con préstamo en curso", async () => {
    const { data } = await libros("novela", 10);
    const cien = data.libros.find((l) => l.id === "n01");
    expect(cien).toMatchObject({ titulo: "Cien años de soledad", copias: 3, copiasPrestadas: 2, copiasDisponibles: 1 });
    expect(cien.usuariosConPrestamo.map((u) => u.nombre).sort()).toEqual(["Diego Fuentes", "Matías Soto"]);
  });

  it("un libro sin préstamos tiene todas sus copias disponibles y ningún usuario", async () => {
    const { data } = await libros("novela", 10);
    const pedro = data.libros.find((l) => l.id === "n04");
    expect(pedro).toMatchObject({ copiasPrestadas: 0, copiasDisponibles: 1, usuariosConPrestamo: [] });
  });

  it("nunca entrega más de 10 libros por género, aunque se pidan más", async () => {
    const { data } = await libros("novela", 50);
    expect(data.libros).toHaveLength(LIMITE_LIBROS_POR_GENERO);
  });

  it("sin límite explícito también entrega como máximo 10", async () => {
    const { data } = await clienteGraphQL.query({
      query: LIBROS_POR_GENERO,
      variables: { genero: "novela" },
      fetchPolicy: "no-cache",
    });
    expect(data.libros).toHaveLength(LIMITE_LIBROS_POR_GENERO);
  });

  it("un género sin libros responde una lista vacía, sin error", async () => {
    const { data, errors } = await libros("poesia", 10);
    expect(errors).toBeUndefined();
    expect(data.libros).toEqual([]);
  });

  it("un error GraphQL en la respuesta llega como error de la consulta", async () => {
    servidor.use(
      graphql.query("LibrosPorGenero", () =>
        HttpResponse.json({ data: null, errors: [{ message: "Falla de prueba", extensions: { code: "X" } }] })
      )
    );
    await expect(libros("novela", 10)).rejects.toThrow("Falla de prueba");
  });
});

describe("filtro de solo disponibles", () => {
  it("sin el filtro, un libro sin copias disponibles sigue en el listado", async () => {
    const { data } = await libros("novela", 10);
    expect(data.libros.find((l) => l.id === "n06")).toMatchObject({ copiasDisponibles: 0 });
  });

  it("con el filtro, se descartan los libros sin copias y el límite se aplica después", async () => {
    const { data } = await clienteGraphQL.query({
      query: LIBROS_POR_GENERO,
      variables: { genero: "novela", limite: 10, soloDisponibles: true },
      fetchPolicy: "no-cache",
    });
    expect(data.libros.map((l) => l.id)).not.toContain("n06");
    expect(data.libros).toHaveLength(10);
    expect(data.libros.every((l) => l.copiasDisponibles > 0)).toBe(true);
  });
});

describe("búsqueda y total", () => {
  it("el total cuenta todos los libros que coinciden, aunque la lista se limite a 10", async () => {
    const { data } = await clienteGraphQL.query({
      query: LIBROS_POR_GENERO,
      variables: { genero: "novela", limite: 10 },
      fetchPolicy: "no-cache",
    });
    expect(data.libros).toHaveLength(10);
    const { data: conteo } = await clienteGraphQL.query({ query: CONTAR_LIBROS, variables: { genero: "novela" }, fetchPolicy: "no-cache" });
    expect(conteo.contarLibros).toBe(12);
  });

  it("busca por autor sin distinguir tildes ni mayúsculas, y el total respeta la búsqueda", async () => {
    const { data } = await clienteGraphQL.query({
      query: CONTAR_LIBROS,
      variables: { genero: "novela", busqueda: "GARCIA" },
      fetchPolicy: "no-cache",
    });
    expect(data.contarLibros).toBe(3);
  });
});
