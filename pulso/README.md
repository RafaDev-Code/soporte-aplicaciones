# PULSO · ¿Se perdió el descuento del combo?

[Probar la demo](https://rafacreadigital.com.ar/landings/pulso/#combos) · [Caso ilustrado en PDF](Caso-PULSO.pdf) · [Volver al índice](../README.md)

> **Consulta simulada**
>
> Cambié la creatina de 300 a 500 g y ahora el total es más alto. ¿Se me borró el descuento?

**Resolución.** La promoción siguió activa. El tamaño nuevo cuesta $13.000 más antes del descuento y $11.700 más después de aplicarlo. La diferencia coincide con lo que muestra el bolso.

## Qué preguntaría primero

Pediría el combo, las presentaciones, las cantidades, los importes antes y después y si se incluyó envío. También preguntaría dónde se vio el cambio, en el selector de productos o en el bolso. Si hace falta una captura, pediría solo el detalle del cálculo con los datos personales ocultos.

## Cómo reproducir el caso

1. Abrir la demo en una ventana privada, con el bolso vacío. Ir a **Armá tu combo** y elegir **Trío Pulso**.
2. Tocar la creatina y seleccionar **300 g · Sin sabor**. Anotar los tres productos y ambos precios.
3. Cambiar solo la creatina a **500 g · Sin sabor**. Esperar que se mantengan la proteína, el shaker y el 10 % por tres unidades.
4. Tocar **Sumar al bolso** una vez. Comparar el subtotal sin envío con el selector.

| Dato observado | Con 300 g | Con 500 g |
| --- | ---: | ---: |
| Whey Protein, vainilla de 900 g | $48.000 | $48.000 |
| Creatina Monohidrato, sin sabor | $29.000 | $42.000 |
| Shaker Essential negro y lima, 600 ml | $12.500 | $12.500 |
| Precio de lista | $89.500 | $102.500 |
| Descuento calculado | −$8.950 | −$10.250 |
| **Total sin envío** | **$80.550** | **$92.250** |

**Control independiente.** ($42.000 − $29.000) × 0,90 = $11.700. En pantalla, $92.250 − $80.550 = $11.700. El bolso mostró $10.250 de descuento para la segunda variante.

| [Antes · 300 g](pulso-300.png) | [Después · 500 g](pulso-500.png) |
| --- | --- |
| ![Combo de 300 g por $80.550](pulso-300.png) | ![Combo de 500 g por $92.250](pulso-500.png) |

## Qué pasa en el límite de la promoción

Al quitar el shaker quedaron dos unidades y desapareció la promoción. La cuenta fue $48.000 + $42.000 = **$90.000**. Al tocar **Deshacer** se restauraron el shaker y el descuento, con un total de **$92.250**. Por eso sacar un artículo de $12.500 solo redujo el importe a pagar en $2.250.

[Ver dos unidades](pulso-dos.png) · [Ver tres unidades restauradas](pulso-restaurado.png) · [Registro de ejecución](../pruebas/observaciones.json)

## Respuesta al usuario

> Tu combo sigue con el 10 % de descuento. La creatina de 500 g cuesta $13.000 más y, con la promoción, la diferencia es de $11.700. El total queda en $92.250 antes del envío. Se conservaron la proteína y el shaker.

**Cuándo derivar.** Si las mismas tres unidades y precios dan otro subtotal sin envío, repetiría la prueba con el bolso vacío. Si se reproduce, enviaría al equipo de desarrollo el paso exacto, la diferencia económica, fecha, versión del navegador, imágenes antes y después y cuántos pedidos podría afectar. Si ya hubo un cobro real, priorizaría su revisión con el sector responsable y evitaría pedir que la persona vuelva a pagar.

Prueba del 29/12/2026 en Chromium, 1440 × 1000. Precios de muestra en ARS. Sin compras reales. El [pedido C de SQLite](../sql/README.md) se creó para practicar un desvío y no pertenece a esta demo.
