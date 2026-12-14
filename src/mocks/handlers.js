import { http, HttpResponse } from "msw";
import { prestamos, usuarios, libros } from "./datos";
import { simularEscenario } from "./falla";
import { handlersGraphql } from "./graphql";
import { prestamosDeUsuario } from "../utils/prestamos";

// API REST simulada con MSW. Cada handler intercepta una ruta GET y responde JSON,
// igual que lo haría un backend real.
//
//   GET /api/usuarios        Lista de usuarios (id y nombre)
//   GET /api/usuarios/:id    Usuario con sus préstamos (libro, fecha de préstamo y de devolución); 404 si no existe
//
// Los libros por género y su disponibilidad se consultan por GraphQL (graphql.js).

const handlersRest = [
  http.get("/api/usuarios", async () => {
    const falla = await simularEscenario();
    if (falla) return falla;

    return HttpResponse.json(usuarios);
  }),

  http.get("/api/usuarios/:id", async ({ params }) => {
    const falla = await simularEscenario();
    if (falla) return falla;

    const usuario = usuarios.find((u) => u.id === params.id);
    if (!usuario) {
      return HttpResponse.json({ mensaje: `No existe un usuario con el código "${params.id}"` }, { status: 404 });
    }
    return HttpResponse.json({
      ...usuario,
      prestamos: prestamosDeUsuario(usuario.id, prestamos, libros),
    });
  }),
];

// Lista única de handlers: la usan el Service Worker del sitio y las pruebas (msw/node)
export const handlers = [...handlersRest, ...handlersGraphql];
