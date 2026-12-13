// Configuración del sitio. Completa estos valores antes de publicar.
window.NUMU_CONFIG = {
  // URL que recibe el correo de la lista de espera (por ejemplo un formulario de Formspree
  // o una Cloud Function). Recibe un POST con JSON: { "email": "...", "source": "landing" }.
  // IMPORTANTE: si usas un endpoint, añade su dominio a `connect-src` en la etiqueta Content-Security-Policy
  // de index.html; si no, el navegador bloqueará el envío.
  waitlistEndpoint: "",

  // Alternativa si no tienes endpoint: un correo de contacto. Se abrirá el cliente de correo
  // del visitante con un mensaje listo para enviar.
  contactEmail: ""
};
