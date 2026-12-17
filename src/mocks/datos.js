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
