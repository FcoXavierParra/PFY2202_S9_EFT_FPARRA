import { configureStore } from "@reduxjs/toolkit";
import filtrosReducer from "./filtrosSlice";
import seleccionReducer from "./seleccionSlice";

// Crea una tienda Redux nueva. Las pruebas la usan para partir siempre de un estado limpio.
export function crearStore(estadoInicial) {
  return configureStore({
    reducer: { filtros: filtrosReducer, seleccion: seleccionReducer },
    preloadedState: estadoInicial,
  });
}

// Tienda única de la aplicación
export const store = crearStore();
