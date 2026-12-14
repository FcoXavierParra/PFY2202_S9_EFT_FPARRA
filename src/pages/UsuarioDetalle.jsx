import React, { useEffect } from "react";
import { Link, useParams } from "react-router";
import { useDispatch } from "react-redux";
import { consultasBiblioteca } from "../api/rest/biblioteca";
import { useConsulta } from "../hooks/useConsulta";
import { elegirUsuario } from "../store/seleccionSlice";
import EstadoCarga from "../components/EstadoCarga";
import MensajeError, { AvisoDatosGuardados, IndicadorActualizando } from "../components/MensajeError";

// Ficha de un usuario con sus préstamos (REST): libro, autor, ISBN y fechas de préstamo y devolución
function UsuarioDetalle() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const ficha = useConsulta(consultasBiblioteca.usuario(id));

  useEffect(() => {
    dispatch(elegirUsuario(id));
  }, [dispatch, id]);

  const usuario = ficha.datos;
  return (
    <section aria-labelledby="titulo-usuario">
      <Link to="/usuarios" className="text-sm text-marca hover:underline">
        ← Todos los usuarios
      </Link>

      {ficha.actualizando && <IndicadorActualizando />}
      {ficha.error && usuario && <AvisoDatosGuardados error={ficha.error} onReintentar={ficha.reintentar} />}
      {ficha.error && !usuario && <MensajeError error={ficha.error} onReintentar={ficha.reintentar} />}
      {ficha.cargando && !usuario && !ficha.error && <EstadoCarga texto="Cargando préstamos..." forma="lista" bloques={3} intento={ficha.intento} />}

      {usuario && (
        <>
          <h2 id="titulo-usuario" className="mb-4 mt-3 text-2xl font-bold text-gray-900">
            {usuario.nombre}
          </h2>
          {usuario.prestamos.length === 0 ? (
            <p className="tarjeta text-gray-600">Este usuario no tiene préstamos registrados.</p>
          ) : (
            <div className="tarjeta overflow-x-auto p-0">
              <table className="min-w-full text-left text-sm">
                <caption className="sr-only">Préstamos de {usuario.nombre}</caption>
                <thead className="bg-gray-50 text-gray-700">
                  <tr>
                    <th scope="col" className="px-4 py-3">Libro</th>
                    <th scope="col" className="px-4 py-3">Autor</th>
                    <th scope="col" className="px-4 py-3">ISBN</th>
                    <th scope="col" className="px-4 py-3">Préstamo</th>
                    <th scope="col" className="px-4 py-3">Devolución</th>
                  </tr>
                </thead>
                <tbody>
                  {usuario.prestamos.map((p) => (
                    <tr key={p.id} className="border-t border-gray-200">
                      <td className="px-4 py-3 font-medium text-gray-900">{p.libro?.titulo ?? "Libro no disponible"}</td>
                      <td className="px-4 py-3">{p.libro?.autor}</td>
                      <td className="px-4 py-3">{p.libro?.isbn}</td>
                      <td className="px-4 py-3">{p.fechaPrestamo}</td>
                      <td className="px-4 py-3">{p.fechaDevolucion ?? <span className="font-semibold text-amber-700">En préstamo</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default UsuarioDetalle;
