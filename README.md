# La Casa de Numú — landing

Sitio estático (HTML, CSS y JS, sin build ni dependencias) de La Casa de Numú.

Publicado con GitHub Pages: https://medellinpixel-svg.github.io/numu-landing/

## Ver en local
    python -m http.server 8080
    # abrir http://localhost:8080

## Antes de dar por terminado
1. **Lista de espera:** completa `config.js` (`waitlistEndpoint` o `contactEmail`). Sin eso, el formulario
   se oculta y el diálogo solo informa que la app llega pronto a Google Play.
2. **Política de privacidad:** `privacidad.html` aún tiene campos por completar
   (`[FECHA]`, `[NOMBRE O RAZÓN SOCIAL]`, `[CORREO DE CONTACTO]`).
3. **Precios de los planes:** la sección Planes muestra solo los topes; agrega precios cuando estén en Play Console.
4. **Capturas:** las pantallas del teléfono del hero son maquetas HTML con los textos, colores y videos reales de
   la app. Si prefieres capturas reales, guárdalas en `img/` y reemplaza la maqueta.

## Assets
- `img/mentor-*.webp`: retratos de los mentores (720 px).
- `media/*.mp4` y `*.webp`: videos de la app recomprimidos (540 px, sin audio) y su póster.
  `casa.mp4` es la animación de intro; `bosque-*.mp4` son las tres escenas del Bosque.
