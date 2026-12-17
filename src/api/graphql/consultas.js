import { gql } from "@apollo/client";

// Consultas GraphQL de la biblioteca. Los nombres de operación son los que usa el mock de MSW
// (src/mocks/graphql.js). El contrato completo está en schema.graphql.
export const GENEROS = gql`
  query Generos {
    generos {
      id
      nombre
    }
  }
`;

// Una página de libros (máximo 10) que cumple los filtros
export const LIBROS_POR_GENERO = gql`
  query LibrosPorGenero($genero: ID!, $pagina: Int, $limite: Int, $soloDisponibles: Boolean, $busqueda: String) {
    libros(genero: $genero, pagina: $pagina, limite: $limite, soloDisponibles: $soloDisponibles, busqueda: $busqueda) {
      id
      titulo
      autor
      isbn
      copias
      copiasPrestadas
      copiasDisponibles
      usuariosConPrestamo {
        id
        nombre
      }
    }
  }
`;

// Total de libros que cumplen los mismos filtros, sin el límite de 10
export const CONTAR_LIBROS = gql`
  query ContarLibros($genero: ID!, $soloDisponibles: Boolean, $busqueda: String) {
    contarLibros(genero: $genero, soloDisponibles: $soloDisponibles, busqueda: $busqueda)
  }
`;
