// Datos simulados de la biblioteca "Lecturas para Todos". Son la fuente de MSW para la API REST
// (usuarios y sus préstamos) y para la API GraphQL (libros por género con copias y usuarios en préstamo).

// Géneros: la clave viaja en la API; el texto es el que muestra la interfaz
export const generos = {
  novela: "Novela",
  ciencia: "Ciencia",
  historia: "Historia",
};

// Libros. "copias" es el total de ejemplares; las prestadas se calculan con los préstamos sin devolución.
export const libros = [
  { id: "n01", titulo: "Cien años de soledad", autor: "Gabriel García Márquez", isbn: "9780307474728", genero: "novela", copias: 3 },
  { id: "n02", titulo: "Rayuela", autor: "Julio Cortázar", isbn: "9788437604572", genero: "novela", copias: 2 },
  { id: "n03", titulo: "La casa de los espíritus", autor: "Isabel Allende", isbn: "9788401337208", genero: "novela", copias: 2 },
  { id: "n04", titulo: "Pedro Páramo", autor: "Juan Rulfo", isbn: "9786071600271", genero: "novela", copias: 1 },
  { id: "n05", titulo: "El amor en los tiempos del cólera", autor: "Gabriel García Márquez", isbn: "9780307387325", genero: "novela", copias: 2 },
  { id: "n06", titulo: "Ficciones", autor: "Jorge Luis Borges", isbn: "9789500390168", genero: "novela", copias: 1 },
  { id: "n07", titulo: "Crónica de una muerte anunciada", autor: "Gabriel García Márquez", isbn: "9780307387349", genero: "novela", copias: 2 },
  { id: "n08", titulo: "Mujercitas", autor: "Louisa May Alcott", isbn: "9780142437063", genero: "novela", copias: 1 },
  { id: "n09", titulo: "El principito", autor: "Antoine de Saint-Exupéry", isbn: "9780156012195", genero: "novela", copias: 3 },
  { id: "n10", titulo: "1984", autor: "George Orwell", isbn: "9780451524935", genero: "novela", copias: 2 },
  { id: "n11", titulo: "Orgullo y prejuicio", autor: "Jane Austen", isbn: "9780141439518", genero: "novela", copias: 2 },
  { id: "n12", titulo: "El retrato de Dorian Gray", autor: "Oscar Wilde", isbn: "9780141439570", genero: "novela", copias: 1 },
  { id: "c01", titulo: "Cosmos", autor: "Carl Sagan", isbn: "9780345539434", genero: "ciencia", copias: 2 },
  { id: "c02", titulo: "Una breve historia del tiempo", autor: "Stephen Hawking", isbn: "9780553380163", genero: "ciencia", copias: 1 },
  { id: "c03", titulo: "El gen egoísta", autor: "Richard Dawkins", isbn: "9780199291151", genero: "ciencia", copias: 2 },
  { id: "h01", titulo: "Sapiens", autor: "Yuval Noah Harari", isbn: "9780062316097", genero: "historia", copias: 2 },
  { id: "h02", titulo: "Guns, gérmenes y acero", autor: "Jared Diamond", isbn: "9780393354324", genero: "historia", copias: 1 },
  { id: "c04", titulo: "El universo elegante", autor: "Brian Greene", isbn: "9780375708107", genero: "ciencia", copias: 2 },
  { id: "c05", titulo: "La teoría del todo", autor: "Stephen Hawking", isbn: "9780553380163", genero: "ciencia", copias: 1 },
  { id: "c06", titulo: "Primavera silenciosa", autor: "Rachel Carson", isbn: "9780618249060", genero: "ciencia", copias: 2 },
  { id: "c07", titulo: "El mundo embrujado", autor: "Carl Sagan", isbn: "9780394502946", genero: "ciencia", copias: 1 },
  { id: "c08", titulo: "El relojero ciego", autor: "Richard Dawkins", isbn: "9780393315700", genero: "ciencia", copias: 2 },
  { id: "c09", titulo: "Los cazadores de microbios", autor: "Paul de Kruif", isbn: "9780156180337", genero: "ciencia", copias: 1 },
  { id: "c10", titulo: "Breve historia de casi todo", autor: "Bill Bryson", isbn: "9780767908184", genero: "ciencia", copias: 2 },
  { id: "c11", titulo: "La estructura de las revoluciones científicas", autor: "Thomas Kuhn", isbn: "9780226458083", genero: "ciencia", copias: 1 },
  { id: "c12", titulo: "La física de lo imposible", autor: "Michio Kaku", isbn: "9780385520867", genero: "ciencia", copias: 2 },
  { id: "h03", titulo: "El mundo de ayer", autor: "Stefan Zweig", isbn: "9780143039082", genero: "historia", copias: 2 },
  { id: "h04", titulo: "La era de la revolución", autor: "Eric Hobsbawm", isbn: "9780297796879", genero: "historia", copias: 1 },
  { id: "h05", titulo: "Historia del mundo en 100 objetos", autor: "Neil MacGregor", isbn: "9780241003343", genero: "historia", copias: 2 },
  { id: "h06", titulo: "Historia del siglo XX", autor: "Eric Hobsbawm", isbn: "9781841155067", genero: "historia", copias: 1 },
  { id: "h07", titulo: "SPQR: historia de la antigua Roma", autor: "Mary Beard", isbn: "9780871404466", genero: "historia", copias: 2 },
  { id: "h08", titulo: "Una historia de la lectura", autor: "Alberto Manguel", isbn: "9780670813369", genero: "historia", copias: 1 },
  { id: "h09", titulo: "La Ilustración", autor: "Peter Gay", isbn: "9780393006872", genero: "historia", copias: 2 },
  { id: "h10", titulo: "La Segunda Guerra Mundial", autor: "Antony Beevor", isbn: "9780316023740", genero: "historia", copias: 1 },
  { id: "h11", titulo: "La Guerra Fría", autor: "John Lewis Gaddis", isbn: "9780143036685", genero: "historia", copias: 2 },
  { id: "h12", titulo: "El mundo hasta ayer", autor: "Jared Diamond", isbn: "9780670025305", genero: "historia", copias: 1 },
];

// Usuarios de la biblioteca
export const usuarios = [
  { id: "u1", nombre: "Camila Rojas" },
  { id: "u2", nombre: "Matías Soto" },
  { id: "u3", nombre: "Valentina Muñoz" },
  { id: "u4", nombre: "Diego Fuentes" },
  { id: "u5", nombre: "Javiera Castro" },
  { id: "u6", nombre: "Sebastián Pérez" },
  { id: "u7", nombre: "Lucía Herrera" }, // sin préstamos
];

// Préstamos. fechaDevolucion es null mientras el libro sigue prestado (copia en curso).
export const prestamos = [
  { id: "p01", usuarioId: "u1", libroId: "n01", fechaPrestamo: "2026-11-02", fechaDevolucion: "2026-11-20" },
  { id: "p02", usuarioId: "u1", libroId: "n09", fechaPrestamo: "2026-12-01", fechaDevolucion: null },
  { id: "p03", usuarioId: "u2", libroId: "n01", fechaPrestamo: "2026-12-03", fechaDevolucion: null },
  { id: "p04", usuarioId: "u2", libroId: "c01", fechaPrestamo: "2026-11-15", fechaDevolucion: "2026-12-01" },
  { id: "p05", usuarioId: "u3", libroId: "n02", fechaPrestamo: "2026-12-05", fechaDevolucion: null },
  { id: "p06", usuarioId: "u4", libroId: "n01", fechaPrestamo: "2026-12-06", fechaDevolucion: null },
  { id: "p07", usuarioId: "u4", libroId: "h01", fechaPrestamo: "2026-10-20", fechaDevolucion: "2026-11-10" },
  { id: "p08", usuarioId: "u5", libroId: "n10", fechaPrestamo: "2026-12-08", fechaDevolucion: null },
  { id: "p09", usuarioId: "u5", libroId: "c03", fechaPrestamo: "2026-11-25", fechaDevolucion: null },
  { id: "p10", usuarioId: "u6", libroId: "h01", fechaPrestamo: "2026-12-09", fechaDevolucion: null },
  { id: "p11", usuarioId: "u3", libroId: "n06", fechaPrestamo: "2026-12-10", fechaDevolucion: null }, // Ficciones sin copias disponibles
  { id: "p12", usuarioId: "u4", libroId: "c02", fechaPrestamo: "2026-12-11", fechaDevolucion: null }, // Una breve historia del tiempo sin copias disponibles
  { id: "p13", usuarioId: "u5", libroId: "h02", fechaPrestamo: "2026-12-12", fechaDevolucion: null }, // Guns, gérmenes y acero sin copias disponibles
];
