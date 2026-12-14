import {
  LIMITE_LIBROS_POR_GENERO,
  copiasDisponibles,
  prestamosDeUsuario,
  prestamosEnCurso,
  resumenLibro,
} from "../../utils/prestamos";

// Reglas de negocio de la biblioteca, sin red ni React
const libro = { id: "L1", titulo: "T", autor: "A", isbn: "1", genero: "novela", copias: 3 };
const usuarios = [
  { id: "u1", nombre: "Ana" },
  { id: "u2", nombre: "Beto" },
];
const prestamos = [
  { id: "p1", usuarioId: "u1", libroId: "L1", fechaPrestamo: "2026-01-01", fechaDevolucion: null },
  { id: "p2", usuarioId: "u2", libroId: "L1", fechaPrestamo: "2026-01-02", fechaDevolucion: "2026-01-09" },
  { id: "p3", usuarioId: "u2", libroId: "L1", fechaPrestamo: "2026-01-03", fechaDevolucion: null },
  { id: "p4", usuarioId: "u1", libroId: "L2", fechaPrestamo: "2026-01-04", fechaDevolucion: null },
];

describe("regla de límite", () => {
  it("son 10 libros por género", () => {
    expect(LIMITE_LIBROS_POR_GENERO).toBe(10);
  });
});

describe("prestamosEnCurso", () => {
  it("solo cuenta préstamos del libro que aún no se devuelven", () => {
    expect(prestamosEnCurso("L1", prestamos).map((p) => p.id)).toEqual(["p1", "p3"]);
  });

  it("un libro sin préstamos no tiene préstamos en curso", () => {
    expect(prestamosEnCurso("L9", prestamos)).toEqual([]);
  });
});

describe("copiasDisponibles", () => {
  it("es el total menos las prestadas", () => {
    expect(copiasDisponibles(3, 2)).toBe(1);
  });

  it("nunca es negativo aunque los datos sean inconsistentes", () => {
    expect(copiasDisponibles(1, 4)).toBe(0);
  });
});

describe("resumenLibro", () => {
  it("calcula copias prestadas, disponibles y los usuarios con préstamo en curso", () => {
    const resumen = resumenLibro(libro, prestamos, usuarios);
    expect(resumen).toMatchObject({ copiasPrestadas: 2, copiasDisponibles: 1 });
    expect(resumen.usuariosConPrestamo).toEqual([
      { id: "u1", nombre: "Ana" },
      { id: "u2", nombre: "Beto" },
    ]);
  });

  it("omite préstamos cuyo usuario no existe", () => {
    const resumen = resumenLibro(libro, prestamos, [usuarios[0]]);
    expect(resumen.usuariosConPrestamo).toEqual([{ id: "u1", nombre: "Ana" }]);
  });
});

describe("prestamosDeUsuario", () => {
  const libros = [
    { id: "L1", titulo: "T", autor: "A", isbn: "1", genero: "novela", copias: 3 },
    { id: "L2", titulo: "T2", autor: "A2", isbn: "2", genero: "ciencia", copias: 1 },
  ];

  it("devuelve los préstamos del usuario con datos del libro, incluidos los devueltos", () => {
    const detalle = prestamosDeUsuario("u2", prestamos, libros);
    expect(detalle).toEqual([
      {
        id: "p2",
        fechaPrestamo: "2026-01-02",
        fechaDevolucion: "2026-01-09",
        libro: { id: "L1", titulo: "T", autor: "A", isbn: "1" },
      },
      {
        id: "p3",
        fechaPrestamo: "2026-01-03",
        fechaDevolucion: null,
        libro: { id: "L1", titulo: "T", autor: "A", isbn: "1" },
      },
    ]);
  });

  it("si el libro no existe, deja el libro en null", () => {
    const detalle = prestamosDeUsuario("u1", prestamos, []);
    expect(detalle.every((p) => p.libro === null)).toBe(true);
  });
});
