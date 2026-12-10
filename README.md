# Anclas · app personal (PWA)

Tablero de sueño y hábitos para instalar en el celular. Funciona sin internet y guarda todo en el teléfono.

## 1. Subirla a GitHub Pages (una sola vez)

1. En GitHub creá un repo nuevo, por ejemplo `anclas`. Puede ser público: tus datos no se suben, quedan en el celular.
2. Subí **todo el contenido** de esta carpeta a la raíz del repo: `index.html`, `app.css`, `manifest.webmanifest`, `sw.js` y las carpetas `vendor/`, `fonts/` e `icons/`.
   - Desde la web: *Add file → Upload files*, arrastrás todo y le das *Commit*.
   - Desde la terminal:
     ```
     git init && git add . && git commit -m "Anclas v1"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/anclas.git
     git push -u origin main
     ```
3. En el repo andá a *Settings → Pages*. En *Source* elegí *Deploy from a branch*, después `main` y `/ (root)`, y guardá.
4. En 1–2 minutos queda online en `https://TU_USUARIO.github.io/anclas/`.

## 2. Instalarla en el celu

- **Android (Chrome):** abrí el link, tocá el menú ⋮ y después *Instalar app* o *Agregar a la pantalla principal*.
- **iPhone (Safari):** abrí el link, tocá *Compartir* y después *Agregar a inicio*.

Se abre en pantalla completa, con su propio ícono y sin la barra del navegador.

**Atajos (Android):** mantené apretado el ícono y te aparecen *Escudo*, *Rescate* y *Comidas*. Podés arrastrar *Escudo* a la pantalla de inicio para tener un acceso directo al modo noche.

## 3. Actualizarla

Si cambiás algo, editá `sw.js` y subí la versión (`anclas-v1` → `anclas-v2`). Después cerrá la app y volvé a abrirla dos veces para que tome lo nuevo.

## Notas

- Tus checks, la hora de despertar y los contadores quedan guardados en el celular, no en internet.
- Si desinstalás la app o borrás los datos del navegador, los contadores vuelven a cero.
- El timer de postura funciona mientras la app esté abierta. Para los avisos de despertar y dormir, usá las alarmas del celular.
- Para probarla en la PC: `npx serve .` dentro de esta carpeta. Abrir el `index.html` con doble clic no alcanza, porque el service worker necesita un servidor.
