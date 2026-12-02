/* =====================================================================
   Interruptor de la web (lo leen index.html y catalogo.html).

   MODO_PRUEBA = true   -> versión de prueba: se ven los textos «Prototipo», funcionan las claves de prueba
                           MEDIANOCHE y TRILOGIA y aparece la tarjeta «Próximo juego».
   MODO_PRUEBA = false  -> VERSIÓN DE VENTA (actual): desaparecen esos textos y las claves de prueba dejan de funcionar.

   CLAVES_VENTA: claves de compra PROVISORIAS, guardadas como hash (no como texto). Mientras no haya servidor de
   claves, cada compra recibe la clave de su juego (misma para todos los compradores) y la web la valida aquí.
   Es una protección ligera: oculta la clave, pero quien la tenga puede compartirla. Para generar o cambiar claves:
   python generar_claves_venta.py   (muestra la clave y el hash; en este archivo solo va el hash).
   El enlace  https://<web>/?clave=<CLAVE>  desbloquea el juego solo: sirve para el correo de compra.

   CLAVES_API: cuando exista un servidor de claves, dirección que recibe POST {"clave":"..."} y responde
   {"juego":"mm1"} o {"juego":"trilogia"}; las claves de CLAVES_VENTA se siguen aceptando primero.
   ===================================================================== */
window.MODO_PRUEBA = false;
window.CLAVES_API = '';
window.CLAVES_VENTA = {
  mm1: ["23qidkmsgim", "14k0aghhw24"],
  trilogia: ["uzgj2av91y", "m5lnsszdec"]
};
