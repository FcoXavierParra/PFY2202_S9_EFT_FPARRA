import { crearStore } from "../../store";
import { elegirGenero, fijarBusqueda, fijarSoloDisponibles } from "../../store/filtrosSlice";
import { elegirUsuario, limpiarSeleccion } from "../../store/seleccionSlice";

// Estado de interfaz en Redux: filtros de /libros y usuario seleccionado
describe("filtro de género", () => {
  it("empieza en el primer género de la lista", () => {
    expect(crearStore().getState().filtros.genero).toBe("novela");
  });

  it("acepta un género conocido", () => {
    const tienda = crearStore();
    tienda.dispatch(elegirGenero("ciencia"));
    expect(tienda.getState().filtros.genero).toBe("ciencia");
  });

  it("ignora un género desconocido", () => {
    const tienda = crearStore();
    tienda.dispatch(elegirGenero("poesia"));
    expect(tienda.getState().filtros.genero).toBe("novela");
  });
});

describe("filtro de solo disponibles", () => {
  it("empieza desactivado", () => {
    expect(crearStore().getState().filtros.soloDisponibles).toBe(false);
  });

  it("se activa y se desactiva sin afectar el género", () => {
    const tienda = crearStore();
    tienda.dispatch(fijarSoloDisponibles(true));
    expect(tienda.getState().filtros).toEqual({ genero: "novela", soloDisponibles: true, busqueda: "", pagina: 1 });
    tienda.dispatch(fijarSoloDisponibles(false));
    expect(tienda.getState().filtros.soloDisponibles).toBe(false);
  });
});

describe("búsqueda por texto", () => {
  it("guarda el texto escrito, sin cambiar los otros filtros", () => {
    const tienda = crearStore();
    tienda.dispatch(fijarBusqueda("borges"));
    expect(tienda.getState().filtros).toEqual({ genero: "novela", soloDisponibles: false, busqueda: "borges", pagina: 1 });
  });
});

describe("selección de usuario", () => {
  it("guarda y limpia el usuario elegido", () => {
    const tienda = crearStore();
    tienda.dispatch(elegirUsuario("u3"));
    expect(tienda.getState().seleccion.usuarioId).toBe("u3");
    tienda.dispatch(limpiarSeleccion());
    expect(tienda.getState().seleccion.usuarioId).toBeNull();
  });
});
