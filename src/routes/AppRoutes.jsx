import React, { lazy } from "react";
import { Routes, Route, Navigate } from "react-router";
import Layout from "../layouts/Layout";

// Rutas del sitio. Cada página se descarga recién cuando se visita (React.lazy).
// No hay login: la entrada directa lleva al listado de libros.
const Libros = lazy(() => import("../pages/Libros"));
const Usuarios = lazy(() => import("../pages/Usuarios"));
const UsuarioDetalle = lazy(() => import("../pages/UsuarioDetalle"));
const NoEncontrado = lazy(() => import("../pages/NoEncontrado"));

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/libros" replace />} />
        <Route path="libros" element={<Libros />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="usuarios/:id" element={<UsuarioDetalle />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
