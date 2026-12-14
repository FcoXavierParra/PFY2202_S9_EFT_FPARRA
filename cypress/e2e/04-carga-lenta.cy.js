// Flujo F8 (ver README): con el servidor lento, la página muestra el estado de carga y luego los datos.

describe("Carga lenta del servidor", () => {
  it("F8: muestra el estado de carga y después el listado completo", () => {
    cy.visitarConEscenario("/libros?genero=novela", "lento");

    cy.contains("Cargando libros...", { timeout: 4000 }).should("be.visible");
    cy.get("article", { timeout: 10000 }).should("have.length", 10);
    cy.contains("Cargando libros...").should("not.exist");
    cy.screenshot("F8-listado-tras-carga-lenta");
  });
});
