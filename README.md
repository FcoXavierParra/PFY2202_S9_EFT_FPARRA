# Lecturas para Todos · Evaluación final transversal (S9)

Aplicación de biblioteca para consultar los libros por género (con copias prestadas y disponibles) y los préstamos de cada usuario. Frontend en React con datos simulados (mock) por REST y GraphQL. Sin login y solo lectura.

**Sitio publicado:** https://fcoxavierparra.github.io/PFY2202_S9_EFT_FPARRA/
**Video de presentación:** [pendiente, enlace de Kaltura]

## Tecnologías

| Área | Tecnología |
|---|---|
| Interfaz | React 18, Tailwind CSS 3 |
| Navegación | React Router 7 |
| Estado | Redux Toolkit y react-redux (filtro de género y usuario seleccionado) |
| REST y GraphQL | Cliente REST propio con caché y reintentos; Apollo Client 4 |
| Backend mock | MSW 2 (Service Worker en el sitio y en Cypress; Node en Jest) |
| Pruebas unitarias | Jest 30, React Testing Library, user-event |
| Pruebas E2E | Cypress 16 |
| Calidad | ESLint 9 (configuración plana), GitHub Actions |

## Reglas de negocio

- Máximo 10 libros por página. Si un género tiene más, la lista se reparte en páginas con botones Anterior y Siguiente. El límite de 10 permite comprobar que los filtros actúan sobre todo el catálogo, y la paginación permite ver el resto.
- Filtro "Solo con copias disponibles": descarta los libros sin copias antes de aplicar el límite de 10.
- Búsqueda por título o autor dentro del género, sin distinguir mayúsculas ni tildes. Muestra hasta 10 resultados y el total ("Mostrando 10 de 12 libros").
- Copias disponibles = copias totales − copias en préstamo sin devolver. Nunca es negativo.
- Un préstamo sin fecha de devolución aparece como "En préstamo".

## Flujos cubiertos por E2E

Se definieron 8 flujos del caso. Cypress cubre los 8 (objetivo de la propuesta: al menos 6, 75 %).

| # | Flujo | Spec |
|---|---|---|
| F1 | Entrada directa muestra la página de inicio, sin login, con accesos a libros y usuarios | 01-listado-filtro-y-copias |
| F2 | Filtro por género muestra 10 libros por página con paginación; "solo disponibles" descarta los libros sin copias y se muestra el total | 01-listado-filtro-y-copias |
| F3 | El género se refleja en la URL y se mantiene al recargar; la búsqueda por texto filtra dentro del género | 01-listado-filtro-y-copias |
| F4 | Cada libro muestra copias disponibles, prestadas y usuarios con préstamo | 01-listado-filtro-y-copias |
| F5 | La ficha de usuario muestra sus préstamos y fechas | 02-usuarios-y-prestamos |
| F6 | Usuario sin préstamos o inexistente muestra un mensaje | 02-usuarios-y-prestamos |
| F7 | Error del servidor avisa y se recupera con Reintentar | 03-error-servidor-y-reintento |
| F8 | Carga lenta muestra el estado de carga y luego los datos | 04-carga-lenta |

Cobertura E2E: **8 de 8 flujos (100 %)**, por encima del 50 % pedido.

## Resultados

| Verificación | Resultado |
|---|---|
| Pruebas unitarias y de integración (Jest) | 19 suites, 126 pruebas, todas pasan |
| Cobertura Jest (sentencias / ramas / funciones / líneas) | 98,36 % / 92,85 % / 97,82 % / 98,72 % (umbral del proyecto: 80 %) |
| E2E (Cypress) | 4 archivos, 9 pruebas, todas pasan |
| ESLint | Sin errores |

Evidencias:
- Salida de Jest: [docs/evidencias/cobertura/salida-npm-test.txt](docs/evidencias/cobertura/salida-npm-test.txt)
- Informe de cobertura: [docs/evidencias/cobertura/informe/index.html](docs/evidencias/cobertura/informe/index.html)
- Resumen de ejecución de Cypress: [docs/evidencias/e2e/salida-cypress.txt](docs/evidencias/e2e/salida-cypress.txt)
- Capturas de los flujos E2E: [docs/evidencias/e2e/](docs/evidencias/e2e/)

## Cómo ejecutarlo

Requisitos: Node.js 24 o compatible.

```bash
npm ci
npm run dev          # aplicación en http://localhost:5173
npm test             # pruebas unitarias y de integración, con cobertura
npm run lint         # ESLint
npm run e2e          # pruebas E2E (levanta el servidor de desarrollo)
npm run e2e:open     # pruebas E2E con la interfaz de Cypress
npm run build        # compilación para producción
```

## Estructura

```
src/
  api/          Cliente REST, caché, Apollo y consultas GraphQL
  components/   Tarjeta de libro, mensajes de error, carga y panel de pruebas
  hooks/        useConsulta (datos REST con caché y reintentos)
  layouts/      Cabecera, menú y panel de pruebas
  mocks/        Datos, handlers REST y GraphQL de MSW, escenarios de fallo
  pages/        Libros, Usuarios, ficha de usuario, no encontrado
  routes/       Rutas de React Router
  store/        Redux Toolkit: filtro de género y selección de usuario
  utils/        Reglas de negocio (préstamos y copias)
cypress/        Pruebas E2E y comandos propios
schema.graphql  Contrato de la API GraphQL simulada
```

## Decisiones

- **Redux para el estado de interfaz** (género y usuario seleccionado). Los datos del servidor siguen con el cliente REST y Apollo, con su caché.
- **Filtro en la URL** (`?genero=`), para que un enlace abra el mismo filtro.
- **Página de inicio** con accesos a las dos secciones. La entrada directa no pide login, pero no lleva a la lista sin presentación.
- **Límite de 10 libros** en el servidor mock, y no solo en la interfaz.
- **Umbral de cobertura Jest del 80 %** (la pauta pide más de 70 %).
- **Sin login ni operaciones de escritura**, como pide el caso.

## Integración continua

- `ci.yml`: en cada cambio, ESLint y pruebas E2E.
- `deploy.yml`: en cada cambio a main, pruebas, compilación y publicación en GitHub Pages con el informe de cobertura.
