# Weather Dashboard

Dashboard del clima **mobile-first** construido con HTML, CSS y Vanilla JS usando la API de Open-Meteo. Es un proyecto práctico enfocado en arquitectura modular, resiliencia ante red inestable y persistencia en `localStorage` antes de dar el salto a Node.js.

## Por qué existe este proyecto
Este repo no busca competir con una app comercial del clima. Es un proyecto práctico para asentar bases de arquitectura frontend (módulos, estado, `localStorage`, errores de red y Git limpio) antes de dar el salto a Node.js y backend. 

## Objetivo y alcance del MVP
- Búsqueda de ciudades con resultados y manejo de errores/estados `stale`.
- Clima actual, pronóstico por horas (24h) y pronóstico extendido (7 días).
- Cambio instantáneo de unidades (`°C` / `°F`).
- Ciudades guardadas en menú hamburguesa con persistencia en `localStorage`.
- Borrado de ciudades con opción temporal de **Deshacer** (sin modales bloqueantes).

## Estructura planeada
```text
├── index.html
├── public/
├── styles/
├── scripts/
│   ├── main.js
│   ├── ui.js
│   ├── petitions.js
│   └── utils/
└── workers/
```

## Decisiones técnicas (y por qué)
- **Cambio de unidades sin modal:** reduce fricción en móvil para consultas rápidas.
- **Borrado inmediato en `localStorage` + aviso para deshacer:** mantiene sincronizado el almacenamiento incluso si se cierra la pestaña o se apaga el teléfono.
- **Ciudades guardadas en el menú hamburguesa:** mantiene limpia la pantalla principal y evita mezclar favoritos con búsquedas recientes.
- **Separación de responsabilidades:** `petitions.js` maneja red, `ui.js` el renderizado del DOM y utilidades las conversiones.

## Próximos pasos
- [x] Estructura semántica en `index.html`
- [x] Estilos base *mobile-first* en `styles/`
- [ ] Peticiones a Open-Meteo API (`petitions.js`)
- [ ] Persistencia en `localStorage` y botón Deshacer
- [ ] Estado offline / `stale` y Service Worker



## Notas del proceso

## Notas del proceso

- **01/01/2027:** Avancé con las peticiones a Open-Meteo (clima por coordenadas) combinadas con geolocalización del navegador para mostrar el clima de la ubicación actual. Quedó pendiente resolver el buscador de ciudades con *debounce* (`350 ms` con `clearTimeout`/`setTimeout`) y el flujo asíncrono (`renderizarBuscador` / `ubicacionCiudades`).
- **Manejo de datos en JS:** Un `addEventListener` no devuelve resultados con `return`; conviene leerlos en un callback (`onResultados`) o actualizar una variable fuera del listener usando `datos?.results ?? []` (`?.` para evitar errores si es `null`/`undefined` y `??` para caer en `[]`).
- **Módulos y limpieza:** Mantener imports con extensión `.js` en ES Modules del navegador y quitar `async` de funciones que no usan `await`.
- **Commits en Git:** Hacer commits cortos y de un solo tema (sin bitácora personal en el título), dejando espacio tras `-m` (`git commit -m "..."`) y subiendo con `git push origin main`.

