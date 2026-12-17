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

// Libros del género (máximo 10) que cumplen los filtros
export const LIBROS_POR_GENERO = gql`
  query LibrosPorGenero($genero: ID!, $limite: Int, $soloDisponibles: Boolean, $busqueda: String) {
    libros(genero: $genero, limite: $limite, soloDisponibles: $soloDisponibles, busqueda: $busqueda) {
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
