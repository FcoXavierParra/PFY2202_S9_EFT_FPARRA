import React from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { consultasBiblioteca } from "../api/rest/biblioteca";
import { useConsulta } from "../hooks/useConsulta";
import { elegirUsuario } from "../store/seleccionSlice";
import EstadoCarga from "../components/EstadoCarga";
import MensajeError, { AvisoDatosGuardados, IndicadorActualizando } from "../components/MensajeError";

// Lista de usuarios (REST). Al elegir uno, la selección se guarda en Redux.
function Usuarios() {
  const dispatch = useDispatch();
  const seleccionado = useSelector((estado) => estado.seleccion.usuarioId);
  const lista = useConsulta(consultasBiblioteca.usuarios());

  return (
    <section aria-labelledby="titulo-usuarios">
      <h2 id="titulo-usuarios" className="mb-4 text-2xl font-bold text-gray-900">
        Usuarios
      </h2>

      {lista.actualizando && <IndicadorActualizando />}
      {lista.error && lista.datos && <AvisoDatosGuardados error={lista.error} onReintentar={lista.reintentar} />}
      {lista.error && !lista.datos && <MensajeError error={lista.error} onReintentar={lista.reintentar} />}
      {lista.cargando && !lista.datos && !lista.error && <EstadoCarga texto="Cargando usuarios..." forma="lista" bloques={4} intento={lista.intento} />}

      {lista.datos && (
        <ul className="space-y-2">
          {lista.datos.map((usuario) => (
            <li key={usuario.id}>
              <Link
                to={`/usuarios/${usuario.id}`}
                onClick={() => dispatch(elegirUsuario(usuario.id))}
                aria-current={seleccionado === usuario.id ? "true" : undefined}
                className={`tarjeta flex items-center justify-between hover:border-marca ${
                  seleccionado === usuario.id ? "border-marca" : ""
                }`}
              >
                <span className="font-medium text-gray-900">{usuario.nombre}</span>
                <span className="text-sm text-marca">Ver préstamos →</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Usuarios;
