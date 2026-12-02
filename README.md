# 🏴‍☠️ El pirata y los cofres · Pequeños Piratas

Juego 3D de piratas para jugar en navegador, pantallas interactivas.
Versión para niños: caza cofres y esquiva al kraken.

## Publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub y sube **todo el contenido de esta carpeta** (no la carpeta en sí).
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Elige la rama `main` y la carpeta `/ (root)`. Guarda.
4. En uno o dos minutos tendrás una dirección como `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## Instalar como aplicación
Abre la dirección una vez **con internet** y espera a que cargue el menú.

| Dispositivo | Cómo instalarlo |
|---|---|
| Pantalla interactiva o PC con Windows | Chrome o Edge: icono de instalar en la barra de direcciones, o menú ⋮ → *Instalar El pirata y los cofres* |
| Pantalla con Android | Chrome: menú ⋮ → *Instalar aplicación* |
| Tablet o móvil Android | Igual que arriba; queda con su icono |
| iPad / iPhone | Safari: Compartir → *Añadir a pantalla de inicio* (VR no disponible) |

Tras la primera carga el juego funciona **sin conexión**.

## Jugar sin conexión desde la primera vez (recomendado)
El juego usa la librería three.js 0.160.0, que por defecto se descarga de internet y se guarda tras la primera visita.
Para no depender de ella:
1. Descarga `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js`.
2. Guárdala como `vendor/three.min.js`.
3. En `index.html`, cambia la línea `<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js">` por `<script src="vendor/three.min.js">`.
4. En `sw.js` sube `VERSION` (por ejemplo `pequenos-v1-2`) y vuelve a publicar.

## Actualizar el juego
Reemplaza `index.html`, sube el número de `VERSION` en `sw.js` y haz commit. Los dispositivos recibirán la versión nueva al abrirlo con internet.

## Convertirlo en APK o paquete de Windows
Con la dirección publicada, entra en <https://www.pwabuilder.com>, pega la dirección y elige Android o Windows. Para tiendas (Google Play, Microsoft Store, Meta Horizon) hay que cumplir los requisitos de cada una.

## Controles
Flechas: avanzar y girar · W/S: subir y bajar · Espacio: cañón · C: cámara · P o Esc: pausa · H: ocultar botones táctiles. Mando compatible.

## Créditos
Icono y juego creados con Claude. Librería 3D: three.js (licencia MIT).
