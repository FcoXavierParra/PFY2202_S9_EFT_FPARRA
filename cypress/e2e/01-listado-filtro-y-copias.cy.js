// Flujos F1 a F4 (ver README): página de inicio, filtro por género con límite de 10 y solo disponibles,
// filtro en la URL y copias visibles.

describe("Inicio, listado de libros, filtros y copias", () => {
  it("F1: la entrada directa muestra la página de inicio, sin login, y lleva a los libros", () => {
    cy.visitarConEscenario("/");
    cy.location("pathname").should("eq", "/");
    cy.contains("h2", "Lecturas para Todos").should("be.visible");
    cy.screenshot("F1-pagina-de-inicio");

    cy.contains("a", "Libros por género").click();
    cy.location("pathname").should("eq", "/libros");
    cy.contains("h2", "Libros por género").should("be.visible");
  });

  it("F2: el filtro por género muestra como máximo 10 libros, y solo disponibles descarta los sin copias", () => {
    cy.visitarConEscenario("/libros?genero=novela");
    cy.get("article").should("have.length", 10);
    cy.contains("Mostrando 1–10 de 12 libros de Novela.").should("be.visible");
    cy.contains("Página 1 de 2").should("be.visible");
    cy.contains("h3", "Ficciones").should("be.visible");
    cy.screenshot("F2-filtro-novela-maximo-10");

    cy.contains("button", "Siguiente →").click();
    cy.contains("Mostrando 11–12 de 12 libros de Novela.").should("be.visible");
    cy.get("article").should("have.length", 2);

    cy.get("#filtro-disponibles").check();
    cy.contains("Mostrando 1–10 de 11 libros de Novela con copias disponibles.").should("be.visible");
    cy.contains("h3", "Ficciones").should("not.exist");
    cy.screenshot("F2b-solo-disponibles");
  });

  it("F3: cambiar el género actualiza el listado y la URL, y se mantiene al recargar", () => {
    cy.visitarConEscenario("/libros?genero=novela");
    cy.get("#filtro-genero").select("ciencia");
    cy.get("article").should("have.length", 10);
    cy.contains("Mostrando 1–10 de 12 libros de Ciencia.").should("be.visible");
    cy.location("search").should("eq", "?genero=ciencia");

    cy.get("#busqueda-libros").type("cosmos");
    cy.get("article").should("have.length", 1);
    cy.contains("h3", "Cosmos").should("be.visible");
    cy.get("#busqueda-libros").clear();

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
