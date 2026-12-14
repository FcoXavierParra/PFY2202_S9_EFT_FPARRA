import { pedirJSON } from "../cliente";

// Consultas REST de la biblioteca: usuarios y sus préstamos. Cada una tiene una clave de caché
// y la función que hace la petición. useConsulta (src/hooks/useConsulta.js) recibe su resultado.
export const consultasBiblioteca = {
  usuarios: () => ({
    clave: "usuarios",
    pedir: (opciones) => pedirJSON("/api/usuarios", opciones),
  }),
  usuario: (id) => ({
    clave: `usuario:${id}`,
    pedir: (opciones) => pedirJSON(`/api/usuarios/${encodeURIComponent(id)}`, opciones),
  }),
};
