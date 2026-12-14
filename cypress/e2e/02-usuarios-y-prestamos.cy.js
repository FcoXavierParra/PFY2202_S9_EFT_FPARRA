// Flujos F5 y F6 (ver README): ficha de usuario con sus préstamos, y usuario sin préstamos o inexistente.

describe("Usuarios y préstamos", () => {
  it("F5: desde la lista se abre la ficha del usuario con sus préstamos", () => {
    cy.visitarConEscenario("/usuarios");
    cy.contains("a", "Camila Rojas").click();

    cy.location("pathname").should("eq", "/usuarios/u1");
    cy.contains("h2", "Camila Rojas").should("be.visible");
    cy.get("table").should("be.visible");
    cy.contains("td", "Cien años de soledad").should("be.visible");
    cy.contains("td", "En préstamo").should("be.visible");
    cy.screenshot("F5-ficha-usuario-prestamos");
  });

  it("F6a: un usuario sin préstamos muestra un mensaje y no una tabla vacía", () => {
    cy.visitarConEscenario("/usuarios/u7");
    cy.contains("h2", "Lucía Herrera").should("be.visible");
    cy.contains("Este usuario no tiene préstamos registrados.").should("be.visible");
    cy.get("table").should("not.exist");
  });

  it("F6b: un usuario inexistente muestra que no se encontró", () => {
    cy.visitarConEscenario("/usuarios/u-no-existe");
    cy.get("[role='alert']").should("contain", "No encontramos lo que buscas");
    cy.screenshot("F6b-usuario-inexistente");
  });
});
