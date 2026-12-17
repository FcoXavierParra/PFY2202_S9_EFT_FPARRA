import { graphql, HttpResponse } from "msw";
import { generos, libros, prestamos, usuarios } from "./datos";
import { simularEscenario } from "./falla";
import { LIMITE_LIBROS_POR_GENERO, resumenLibro } from "../utils/prestamos";

// API GraphQL simulada con MSW. Responde a las operaciones enviadas por POST /graphql.
// El esquema completo está en schema.graphql.
//
//   query Generos                                                  Géneros disponibles para el filtro
//   query LibrosPorGenero($genero, $limite, $soloDisponibles)      Libros del género (máximo 10) con copias y usuarios en préstamo
//
// El filtro de disponibilidad se aplica antes del límite: con "solo disponibles" se listan hasta 10 libros con copias.
// Un género inexistente responde HTTP 200 con una lista vacía; no es un error de la API.

export const handlersGraphql = [
  graphql.query("Generos", async () => {
    const falla = await simularEscenario();
    if (falla) return falla;

    return HttpResponse.json({
      data: {
        generos: Object.entries(generos).map(([id, nombre]) => ({ __typename: "Genero", id, nombre })),
      },
    });
  }),

  graphql.query("LibrosPorGenero", async ({ variables }) => {
    const falla = await simularEscenario();
    if (falla) return falla;

    const { genero, soloDisponibles = false } = variables;
    // El límite nunca supera LIMITE_LIBROS_POR_GENERO, aunque el cliente pida más
    const limite = Math.min(variables.limite ?? LIMITE_LIBROS_POR_GENERO, LIMITE_LIBROS_POR_GENERO);
    const resultado = libros
      .filter((l) => l.genero === genero)
      .map((libro) => resumenLibro(libro, prestamos, usuarios))
      .filter((l) => !soloDisponibles || l.copiasDisponibles > 0)
      .slice(0, limite)
      .map((l) => ({
        __typename: "Libro",
        ...l,
        usuariosConPrestamo: l.usuariosConPrestamo.map((u) => ({ __typename: "Usuario", ...u })),
      }));

    return HttpResponse.json({ data: { libros: resultado } });
  }),
];
