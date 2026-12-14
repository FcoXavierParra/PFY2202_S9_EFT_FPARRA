import { createSlice } from "@reduxjs/toolkit";

// Estado de selección: el usuario que la persona eligió en la lista de usuarios.
const seleccionSlice = createSlice({
  name: "seleccion",
  initialState: { usuarioId: null },
  reducers: {
    elegirUsuario(estado, accion) {
      estado.usuarioId = accion.payload;
    },
    limpiarSeleccion(estado) {
      estado.usuarioId = null;
    },
  },
});

export const { elegirUsuario, limpiarSeleccion } = seleccionSlice.actions;
export default seleccionSlice.reducer;
