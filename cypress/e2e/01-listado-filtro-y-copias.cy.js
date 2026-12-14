// Flujos F1 a F4 (ver README): entrada directa, filtro por género con límite de 10, filtro en la URL y copias visibles.

describe("Listado de libros, filtro y copias", () => {
  it("F1: la entrada directa lleva al listado de libros, sin login", () => {
    cy.visitarConEscenario("/");
    cy.location("pathname").should("eq", "/libros");
    cy.contains("h2", "Libros por género").should("be.visible");
    cy.screenshot("F1-entrada-directa");
  });

  it("F2: el filtro por género muestra como máximo 10 libros", () => {
    cy.visitarConEscenario("/libros?genero=novela");
    cy.get("article").should("have.length", 10);
    cy.contains("Mostrando 10 libros de Novela.").should("be.visible");
    cy.screenshot("F2-filtro-novela-maximo-10");
  });

  it("F3: cambiar el género actualiza el listado y la URL, y se mantiene al recargar", () => {
    cy.visitarConEscenario("/libros?genero=novela");
    cy.get("#filtro-genero").select("ciencia");
    cy.get("article").should("have.length", 3);
    cy.location("search").should("eq", "?genero=ciencia");

    cy.reload();
    cy.get("#filtro-genero").should("have.value", "ciencia");
    cy.contains("h3", "Cosmos").should("be.visible");
  });

  it("F4: cada libro muestra copias disponibles, prestadas y a quién está prestado", () => {
    cy.visitarConEscenario("/libros?genero=novela");
    cy.contains("article", "Cien años de soledad").within(() => {
      cy.contains("Disponibles").next().should("have.text", "1");
      cy.contains("Prestadas").next().should("have.text", "2");
      cy.contains("Matías Soto").should("be.visible");
      cy.contains("Diego Fuentes").should("be.visible");
    });
    cy.screenshot("F4-copias-y-usuarios");
  });
});
