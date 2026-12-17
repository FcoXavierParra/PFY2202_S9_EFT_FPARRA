import { createSlice } from "@reduxjs/toolkit";
import { generos } from "../mocks/datos";

// Estado de los filtros de /libros: género seleccionado y si solo se muestran libros con copias disponibles.
// Es estado de interfaz, no datos del servidor.
const primerGenero = Object.keys(generos)[0];

const filtrosSlice = createSlice({
  name: "filtros",
  initialState: { genero: primerGenero, soloDisponibles: false },
  reducers: {
    elegirGenero(estado, accion) {
      // Solo se aceptan géneros conocidos: un valor inventado no cambia el filtro
      if (accion.payload in generos) estado.genero = accion.payload;
    },
    fijarSoloDisponibles(estado, accion) {
      estado.soloDisponibles = Boolean(accion.payload);
    },
  },
});

export const { elegirGenero, fijarSoloDisponibles } = filtrosSlice.actions;
export default filtrosSlice.reducer;
