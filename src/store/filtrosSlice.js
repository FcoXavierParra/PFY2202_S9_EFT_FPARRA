import { createSlice } from "@reduxjs/toolkit";
import { generos } from "../mocks/datos";

// Estado de los filtros de /libros: el género seleccionado. Es estado de interfaz, no datos del servidor.
const primerGenero = Object.keys(generos)[0];

const filtrosSlice = createSlice({
  name: "filtros",
  initialState: { genero: primerGenero },
  reducers: {
    elegirGenero(estado, accion) {
      // Solo se aceptan géneros conocidos: un valor inventado no cambia el filtro
      if (accion.payload in generos) estado.genero = accion.payload;
    },
  },
});

export const { elegirGenero } = filtrosSlice.actions;
export default filtrosSlice.reducer;
