import React from "react";
import { generos } from "../mocks/datos";

// Libro dentro del listado de /libros: datos del libro, copias prestadas y disponibles,
// y los usuarios que tienen una copia en préstamo (datos de GraphQL)
function TarjetaLibro({ libro }) {
  return (
    <article className="tarjeta flex flex-col" aria-labelledby={`libro-${libro.id}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-marca">{generos[libro.genero] ?? libro.genero}</p>
      <h3 id={`libro-${libro.id}`} className="text-lg font-semibold text-gray-900">
        {libro.titulo}
      </h3>
      <p className="text-sm text-gray-700">{libro.autor}</p>
      <p className="text-xs text-gray-500">ISBN {libro.isbn}</p>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-lg bg-marca-claro p-2">
          <dt className="text-xs text-gray-600">Disponibles</dt>
          <dd className="font-semibold text-marca-oscuro">{libro.copiasDisponibles}</dd>
        </div>
        <div className="rounded-lg bg-gray-100 p-2">
          <dt className="text-xs text-gray-600">Prestadas</dt>
          <dd className="font-semibold text-gray-800">{libro.copiasPrestadas}</dd>
        </div>
      </dl>

      <div className="mt-3 text-sm">
        <p className="font-medium text-gray-700">Prestado a:</p>
        {libro.usuariosConPrestamo.length === 0 ? (
          <p className="text-gray-500">Nadie por ahora</p>
        ) : (
          <ul className="list-inside list-disc text-gray-600">
            {libro.usuariosConPrestamo.map((u) => (
              <li key={u.id}>{u.nombre}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default TarjetaLibro;
