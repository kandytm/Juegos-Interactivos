/* =====================================================================
   Interruptor de la web (lo leen index.html y catalogo.html).

   MODO_PRUEBA = true   -> versión de prueba: se ven los textos «Prototipo», funcionan las
                           claves de prueba MEDIANOCHE y TRILOGIA y el enlace ?clave=..., y
                           aparece la tarjeta «Próximo juego».
   MODO_PRUEBA = false  -> versión final: desaparecen todos esos textos y las claves de prueba
                           dejan de funcionar. Las claves de compra se validan en el servidor
                           indicado en CLAVES_API (ver abajo).

   CLAVES_API: dirección del servidor que valida las claves de compra. Recibe POST con
   {"clave":"..."} y responde {"juego":"mm1"} o {"juego":"trilogia"} si es válida
   (cualquier otra respuesta = clave inválida). Mientras esté vacía y MODO_PRUEBA sea false,
   NINGUNA clave abre un juego: no apaguen el modo de prueba sin conectar el servidor.
   ===================================================================== */
window.MODO_PRUEBA = true;
window.CLAVES_API = '';
