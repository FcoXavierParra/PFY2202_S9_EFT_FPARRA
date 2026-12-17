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

export const LIBROS_POR_GENERO = gql`
  query LibrosPorGenero($genero: ID!, $limite: Int, $soloDisponibles: Boolean) {
    libros(genero: $genero, limite: $limite, soloDisponibles: $soloDisponibles) {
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
