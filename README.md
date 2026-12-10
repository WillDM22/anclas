# Anclas

PWA mobile-first para ordenar hábitos de sueño y del día a día con un sistema de **dos anclas**. Funciona sin conexión y guarda los datos solo en el dispositivo.

**Demo:** https://willdm22.github.io/anclas/

## Funcionalidades

- **Hoy:** dos hábitos ancla con hora de despertar configurable, checklist por bloques del día con barra de progreso y cierre de día con contador acumulado (sin rachas que se reinicien).
- **Rescate:** modo alternativo para días de poco descanso, con calculadora de siesta corta según la hora.
- **Escudo:** guía de respiración animada (4-7-8 y cuadrada) y checklist de rutina nocturna.
- **Comidas:** ideas de comidas simples y un temporizador de pausas activas configurable (30, 45 o 60 min) con aviso sonoro.

## Stack

- React 18 (UMD) + [htm](https://github.com/developit/htm), sin paso de build para JavaScript.
- Tailwind CSS 3, compilado a `app.css`.
- Service worker con estrategia cache-first para uso offline.
- Web App Manifest con accesos directos (`#escudo`, `#rescate`, `#comidas`).
- Persistencia en `localStorage`, con fallback en memoria.

## Estructura

```
index.html             App (componentes y lógica)
app.css                Tailwind compilado
sw.js                  Service worker
manifest.webmanifest   Manifest de la PWA
vendor/                React, ReactDOM, htm
fonts/                 Outfit y Figtree (woff2)
icons/                 Íconos de la app
```

## Desarrollo local

```bash
npx serve .
```

El service worker necesita servirse por HTTP, así que no alcanza con abrir `index.html` directamente.

## Actualizar la versión en caché

Al modificar archivos, incrementá `VERSION` en `sw.js` (por ejemplo `anclas-v1` → `anclas-v2`) para que los dispositivos descarguen la versión nueva.
