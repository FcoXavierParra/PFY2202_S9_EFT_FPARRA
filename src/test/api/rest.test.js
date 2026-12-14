import { http, HttpResponse } from "msw";
import { servidor } from "../setup";
import { pedirJSON } from "../../api/cliente";
import { consultasBiblioteca } from "../../api/rest/biblioteca";

// Pruebas de la API REST mock: listado de usuarios, ficha con préstamos y sus errores
describe("API REST de usuarios", () => {
  it("lista los usuarios con id y nombre", async () => {
    const usuarios = await pedirJSON("/api/usuarios");
    expect(usuarios).toHaveLength(7);
    for (const u of usuarios) {
      expect(u).toEqual({ id: expect.any(String), nombre: expect.any(String) });
    }
  });

  it("entrega la ficha de un usuario con sus préstamos y los datos del libro", async () => {
    const ficha = await pedirJSON("/api/usuarios/u1");
    expect(ficha).toMatchObject({ id: "u1", nombre: "Camila Rojas" });
    expect(ficha.prestamos).toHaveLength(2);
    expect(ficha.prestamos[0]).toEqual({
      id: "p01",
      fechaPrestamo: "2026-11-02",
      fechaDevolucion: "2026-11-20",
      libro: { id: "n01", titulo: "Cien años de soledad", autor: "Gabriel García Márquez", isbn: "9780307474728" },
    });
  });

  it("un préstamo sin devolución tiene fechaDevolucion null", async () => {
    const ficha = await pedirJSON("/api/usuarios/u1");
    expect(ficha.prestamos.find((p) => p.id === "p02").fechaDevolucion).toBeNull();
  });

  it("responde 404 con mensaje para un usuario inexistente", async () => {
    const error = await pedirJSON("/api/usuarios/u-no-existe").catch((e) => e);
    expect(error.tipo).toBe("no-encontrado");
    expect(error.estado).toBe(404);
    expect(error.message).toContain("u-no-existe");
  });

  it("la consulta de ficha usa una clave de caché por usuario", () => {
    expect(consultasBiblioteca.usuario("u2").clave).toBe("usuario:u2");
    expect(consultasBiblioteca.usuarios().clave).toBe("usuarios");
  });

  it("un 500 en el listado se reporta como falla del servidor", async () => {
    servidor.use(http.get("/api/usuarios", () => HttpResponse.json({ mensaje: "x" }, { status: 500 })));
    const error = await pedirJSON("/api/usuarios").catch((e) => e);
    expect(error.tipo).toBe("servidor");
    expect(error.reintentable).toBe(true);
  });
});
