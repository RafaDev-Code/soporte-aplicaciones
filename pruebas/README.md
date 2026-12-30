# Repetir las comprobaciones web

[Volver al índice](../README.md) · [Código de la prueba](recorrido.cjs) · [Observaciones del 29/12/2026](observaciones.json)

Requiere Node.js, npm y conexión a las dos demos. Se usaron Node 24 y Playwright 1.62.1. Desde la carpeta `pruebas`, ejecutar lo siguiente.

```sh
npm ci
npx playwright install chromium
npm test
```

Si ya tenés Chrome, podés omitir la instalación de Chromium y usar `CHROME_BIN=/usr/bin/google-chrome npm test` en Linux. Cada recorrido crea un contexto aislado y escribe capturas nuevas y un JSON en `resultados/`. La evidencia publicada queda intacta.

- [PULSO](../pulso/README.md) comprueba los productos, el descuento, el cambio de tamaño y el límite de dos a tres unidades. La prueba termina en el bolso.
- [Miga](../miga/README.md) comprueba productos, leche, subtotales, total, reparto y detalle para compartir, primero con los valores iniciales y después con avena. Compara ambos recorridos entre escritorio y emulación móvil. También comprueba que empezar con una persona y cambiar a dos dé el mismo pedido que abrir la mesa para dos. Este último control se agregó el 30/12/2026.

Los importes esperados corresponden al catálogo de esa fecha. Si cambia, primero compará el SKU, los precios y la regla de descuento con la nueva versión. Un valor diferente por sí solo no demuestra un defecto. El script no confirma pedidos ni envía mensajes.
