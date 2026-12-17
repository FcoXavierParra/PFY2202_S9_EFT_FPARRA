// Reglas de negocio de la biblioteca, en funciones puras (sin React ni red) para poder probarlas aparte.

// Máximo de libros que se listan por cada género
export const LIMITE_LIBROS_POR_GENERO = 10;

// Préstamos de un libro que todavía no se devuelven
export function prestamosEnCurso(libroId, prestamos) {
  return prestamos.filter((p) => p.libroId === libroId && p.fechaDevolucion === null);
}

// Copias disponibles = total - prestadas. Nunca es negativo, aunque los datos sean inconsistentes.
export function copiasDisponibles(copias, copiasPrestadas) {
  return Math.max(0, copias - copiasPrestadas);
}

// Resumen de un libro, con lo que muestra la interfaz: copias, y usuarios que tienen una copia en curso
export function resumenLibro(libro, prestamos, usuarios) {
  const enCurso = prestamosEnCurso(libro.id, prestamos);
  const copiasPrestadas = enCurso.length;
  const usuariosConPrestamo = enCurso
    .map((p) => usuarios.find((u) => u.id === p.usuarioId))
    .filter(Boolean)
    .map(({ id, nombre }) => ({ id, nombre }));

  return {
    ...libro,
    copiasPrestadas,
    copiasDisponibles: copiasDisponibles(libro.copias, copiasPrestadas),
    usuariosConPrestamo,
  };
}

// Búsqueda de texto en título o autor: no distingue mayúsculas ni tildes. Texto vacío coincide con todo.
const normalizarTexto = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function coincideBusqueda(libro, texto = "") {
  const consulta = normalizarTexto(texto);
  if (!consulta) return true;
  return normalizarTexto(libro.titulo).includes(consulta) || normalizarTexto(libro.autor).includes(consulta);
}

// Préstamos de un usuario, con los datos del libro. Incluye los devueltos y los que siguen en curso.
export function prestamosDeUsuario(usuarioId, prestamos, libros) {
  return prestamos
    .filter((p) => p.usuarioId === usuarioId)
    .map((p) => {
      const libro = libros.find((l) => l.id === p.libroId);
      return {
        id: p.id,
        fechaPrestamo: p.fechaPrestamo,
        fechaDevolucion: p.fechaDevolucion,
        libro: libro ? { id: libro.id, titulo: libro.titulo, autor: libro.autor, isbn: libro.isbn } : null,
      };
    });
}
