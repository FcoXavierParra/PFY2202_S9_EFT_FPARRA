import React from "react";
import { useSearchParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@apollo/client/react";
import { GENEROS, LIBROS_POR_GENERO } from "../api/graphql/consultas";
import { traducirErrorGraphQL } from "../api/graphql/errores";
import { elegirGenero, fijarSoloDisponibles } from "../store/filtrosSlice";
import { generos } from "../mocks/datos";
import { LIMITE_LIBROS_POR_GENERO } from "../utils/prestamos";
import TarjetaLibro from "../components/TarjetaLibro";
import EstadoCarga from "../components/EstadoCarga";
import MensajeError from "../components/MensajeError";

// Listado de libros por género (máximo 10). Los filtros viven en Redux; el género también se refleja en ?genero= de la URL.
function Libros() {
  const dispatch = useDispatch();
  const generoRedux = useSelector((estado) => estado.filtros.genero);
  const soloDisponibles = useSelector((estado) => estado.filtros.soloDisponibles);
  const [params, setParams] = useSearchParams();

  // Si la URL trae un género válido, manda sobre el de Redux (así el enlace compartido abre el filtro correcto)
  const generoUrl = params.get("genero");
  const genero = generoUrl in generos ? generoUrl : generoRedux;

  const { data: datosGeneros } = useQuery(GENEROS);
  const { data, previousData, loading, error, refetch } = useQuery(LIBROS_POR_GENERO, {
    variables: { genero, limite: LIMITE_LIBROS_POR_GENERO, soloDisponibles },
  });

  const cambiarGenero = (valor) => {
    dispatch(elegirGenero(valor));
    setParams({ genero: valor }, { replace: true });
  };

  const libros = (data ?? previousData)?.libros;
  const opciones = datosGeneros?.generos ?? Object.entries(generos).map(([id, nombre]) => ({ id, nombre }));

  return (
    <section aria-labelledby="titulo-libros">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="titulo-libros" className="text-2xl font-bold text-gray-900">
            Libros por género
          </h2>
          <p className="text-sm text-gray-600">Se muestran hasta {LIMITE_LIBROS_POR_GENERO} libros por género.</p>
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <label className="flex flex-col text-sm font-medium text-gray-700">
            Género
            <select
              id="filtro-genero"
              value={genero}
              onChange={(e) => cambiarGenero(e.target.value)}
              className="mt-1 rounded-lg border border-gray-300 bg-white px-3 py-2"
            >
              {opciones.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 pb-2 text-sm font-medium text-gray-700">
            <input
              id="filtro-disponibles"
              type="checkbox"
              checked={soloDisponibles}
              onChange={(e) => dispatch(fijarSoloDisponibles(e.target.checked))}
              className="h-4 w-4 accent-marca"
            />
            Solo con copias disponibles
          </label>
        </div>
      </div>

      {error && !libros && <MensajeError error={traducirErrorGraphQL(error)} onReintentar={() => refetch()} />}
      {loading && !libros && <EstadoCarga texto="Cargando libros..." />}

      {libros && libros.length === 0 && (
        <p className="tarjeta text-gray-600">
          {soloDisponibles
            ? `No hay libros con copias disponibles en el género ${generos[genero]}.`
            : `No hay libros en el género ${generos[genero]}.`}
        </p>
      )}

      {libros && libros.length > 0 && (
        <>
          <p className="mb-3 text-sm text-gray-500" aria-live="polite">
            Mostrando {libros.length} libros de {generos[genero]}
            {soloDisponibles ? " con copias disponibles" : ""}.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {libros.map((libro) => (
              <TarjetaLibro key={libro.id} libro={libro} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Libros;
