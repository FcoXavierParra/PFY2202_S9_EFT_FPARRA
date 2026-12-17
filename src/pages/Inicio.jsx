import React from "react";
import { Link } from "react-router";
import { LIMITE_LIBROS_POR_GENERO } from "../utils/prestamos";

// Página de inicio: presentación de la biblioteca y accesos a las dos secciones
function Inicio() {
  return (
    <section aria-labelledby="titulo-inicio" className="space-y-10">
      <div className="rounded-2xl bg-marca px-6 py-12 text-center text-white shadow sm:py-16">
        <p className="text-5xl" aria-hidden="true">
          📚
        </p>
        <h2 id="titulo-inicio" className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Lecturas para Todos
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">
          Consulta los libros de la biblioteca por género, con sus copias disponibles, y revisa los préstamos de cada
          usuario.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link to="/libros" className="tarjeta flex flex-col hover:border-marca">
          <h3 className="text-xl font-semibold text-gray-900">Libros por género</h3>
          <p className="mt-2 text-gray-600">
            Hasta {LIMITE_LIBROS_POR_GENERO} libros por género, con copias prestadas, disponibles y los usuarios que los
            tienen.
          </p>
          <span className="mt-auto pt-4 text-sm font-medium text-marca">Ver libros →</span>
        </Link>
        <Link to="/usuarios" className="tarjeta flex flex-col hover:border-marca">
          <h3 className="text-xl font-semibold text-gray-900">Usuarios y préstamos</h3>
          <p className="mt-2 text-gray-600">Elige un usuario para ver sus libros prestados, con fechas de préstamo y devolución.</p>
          <span className="mt-auto pt-4 text-sm font-medium text-marca">Ver usuarios →</span>
        </Link>
      </div>
    </section>
  );
}

export default Inicio;
