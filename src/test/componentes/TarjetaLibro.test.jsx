import React from "react";
import { render, screen } from "@testing-library/react";
import TarjetaLibro from "../../components/TarjetaLibro";

// Tarjeta de un libro: copias, ISBN y usuarios con préstamo
const libro = {
  id: "n01",
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  isbn: "9780307474728",
  genero: "novela",
  copias: 3,
  copiasPrestadas: 2,
  copiasDisponibles: 1,
  usuariosConPrestamo: [{ id: "u2", nombre: "Matías Soto" }],
};

describe("TarjetaLibro", () => {
  it("muestra título, autor, ISBN y el género en texto legible", () => {
    render(<TarjetaLibro libro={libro} />);
    expect(screen.getByRole("heading", { name: "Cien años de soledad" })).toBeInTheDocument();
    expect(screen.getByText("Gabriel García Márquez")).toBeInTheDocument();
    expect(screen.getByText("ISBN 9780307474728")).toBeInTheDocument();
    expect(screen.getByText("Novela")).toBeInTheDocument();
  });

  it("muestra copias disponibles y prestadas", () => {
    render(<TarjetaLibro libro={libro} />);
    expect(screen.getByText("Disponibles").nextSibling).toHaveTextContent("1");
    expect(screen.getByText("Prestadas").nextSibling).toHaveTextContent("2");
  });

  it("lista a los usuarios con copia en préstamo", () => {
    render(<TarjetaLibro libro={libro} />);
    expect(screen.getByRole("listitem")).toHaveTextContent("Matías Soto");
  });

  it("sin préstamos indica que nadie lo tiene", () => {
    render(<TarjetaLibro libro={{ ...libro, copiasPrestadas: 0, copiasDisponibles: 3, usuariosConPrestamo: [] }} />);
    expect(screen.getByText("Nadie por ahora")).toBeInTheDocument();
  });
});
