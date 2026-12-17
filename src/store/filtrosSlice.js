import { createSlice } from "@reduxjs/toolkit";
import { generos } from "../mocks/datos";

// Estado de los filtros de /libros: género, solo disponibles y texto de búsqueda.
// Es estado de interfaz, no datos del servidor.
const primerGenero = Object.keys(generos)[0];

const filtrosSlice = createSlice({
  name: "filtros",
  initialState: { genero: primerGenero, soloDisponibles: false, busqueda: "" },
  reducers: {
    elegirGenero(estado, accion) {
      // Solo se aceptan géneros conocidos: un valor inventado no cambia el filtro
      if (accion.payload in generos) estado.genero = accion.payload;
    },
    fijarSoloDisponibles(estado, accion) {
      estado.soloDisponibles = Boolean(accion.payload);
    },
    fijarBusqueda(estado, accion) {
      estado.busqueda = String(accion.payload ?? "");
    },
  },
});

export const { elegirGenero, fijarSoloDisponibles, fijarBusqueda } = filtrosSlice.actions;
export default filtrosSlice.reducer;
