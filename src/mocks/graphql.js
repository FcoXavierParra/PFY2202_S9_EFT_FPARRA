import { graphql, HttpResponse } from "msw";
import { generos, libros, prestamos, usuarios } from "./datos";
import { simularEscenario } from "./falla";
import { LIMITE_LIBROS_POR_GENERO, coincideBusqueda, resumenLibro } from "../utils/prestamos";

// API GraphQL simulada con MSW. Responde a las operaciones enviadas por POST /graphql.
// El esquema completo está en schema.graphql.
//
//   query Generos                                                 Géneros disponibles para el filtro
//   query LibrosPorGenero($genero, $pagina, $limite, filtros...)  Una página de libros (máximo 10 por página)
//   query ContarLibros($genero, filtros...)                       Total de libros que cumplen los filtros
//
// Los filtros (disponibles y búsqueda) se aplican antes de paginar. Un género inexistente responde
// HTTP 200 con una lista vacía; no es un error de la API.

// Libros del género que cumplen los filtros, antes de paginar
function coincidentes({ genero, soloDisponibles = false, busqueda = "" }) {
  return libros
    .filter((l) => l.genero === genero)
    .map((libro) => resumenLibro(libro, prestamos, usuarios))
    .filter((l) => !soloDisponibles || l.copiasDisponibles > 0)
    .filter((l) => coincideBusqueda(l, busqueda));
}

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

    // El tamaño de página nunca supera LIMITE_LIBROS_POR_GENERO, aunque el cliente pida más
    const limite = Math.min(variables.limite ?? LIMITE_LIBROS_POR_GENERO, LIMITE_LIBROS_POR_GENERO);
    const pagina = Math.max(1, variables.pagina ?? 1);
    const resultado = coincidentes(variables)
      .slice((pagina - 1) * limite, pagina * limite)
      .map((l) => ({
        __typename: "Libro",
        ...l,
        usuariosConPrestamo: l.usuariosConPrestamo.map((u) => ({ __typename: "Usuario", ...u })),
      }));

    return HttpResponse.json({ data: { libros: resultado } });
  }),

  graphql.query("ContarLibros", async ({ variables }) => {
    const falla = await simularEscenario();
    if (falla) return falla;

    return HttpResponse.json({ data: { contarLibros: coincidentes(variables).length } });
  }),
];
