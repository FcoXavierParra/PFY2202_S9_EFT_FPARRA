import { createSlice } from "@reduxjs/toolkit";
import { generos } from "../mocks/datos";

// Estado de los filtros de /libros: género, solo disponibles, búsqueda y página actual.
// Cada cambio de filtro vuelve a la primera página. Es estado de interfaz, no datos del servidor.
const primerGenero = Object.keys(generos)[0];

const filtrosSlice = createSlice({
  name: "filtros",
  initialState: { genero: primerGenero, soloDisponibles: false, busqueda: "", pagina: 1 },
  reducers: {
    elegirGenero(estado, accion) {
      // Solo se aceptan géneros conocidos: un valor inventado no cambia el filtro
      if (accion.payload in generos) {
        estado.genero = accion.payload;
        estado.pagina = 1;
      }
    },
    fijarSoloDisponibles(estado, accion) {
      estado.soloDisponibles = Boolean(accion.payload);
      estado.pagina = 1;
    },
    fijarBusqueda(estado, accion) {
      estado.busqueda = String(accion.payload ?? "");
      estado.pagina = 1;
    },
    irAPagina(estado, accion) {
      estado.pagina = Math.max(1, Number(accion.payload) || 1);
    },
  },
});

export const { elegirGenero, fijarSoloDisponibles, fijarBusqueda, irAPagina } = filtrosSlice.actions;
export default filtrosSlice.reducer;
