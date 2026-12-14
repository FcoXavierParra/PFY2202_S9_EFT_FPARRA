// Flujo F7 (ver README): el servidor falla, la interfaz avisa y se recupera con "Reintentar".

describe("Recuperación ante un error del servidor", () => {
  it("F7: muestra el aviso de error en el listado y se recupera con Reintentar", () => {
    cy.visitarConEscenario("/libros?genero=novela", "error500");

    cy.get("[role='alert']").should("contain", "El servidor no está disponible");
    cy.screenshot("F7a-error-servidor");

    // El visitante restablece el servidor desde el panel de pruebas y vuelve a intentarlo
    cy.elegirEscenario("normal");
    cy.contains("button", "Reintentar").click();

    cy.contains("h3", "Cien años de soledad").should("be.visible");
    cy.get("[role='alert']").should("not.exist");
    cy.screenshot("F7b-recuperado-tras-reintentar");
  });
});
