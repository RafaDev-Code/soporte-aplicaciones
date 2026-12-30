# Miga · Una persona se suma y después se va

[Guía de uso en una página](Guia-Miga.pdf) · [Abrir la mesa](https://rafacreadigital.com.ar/landings/miga/#compartir) · [Volver al índice](../README.md)

**Expectativa.** Al pasar de dos personas a tres, se deben conservar los dos desayunos y agregar solo el tercero. Al volver a dos, deben desaparecer el tercer consumo y su importe, incluso en el texto para compartir. Cualquier personalización de los dos primeros lugares debe mantenerse.

## Prueba del 29/12/2026

1. En **Para compartir**, elegir **Armar para dos**. Revisar productos, subtotales y reparto.
2. En **¿Para cuántos?**, elegir **3** y leer el detalle desde **Compartir**, sin enviarlo. Volver con la flecha.
3. Elegir **2**. Comprobar los datos de la mesa y volver a abrir **Compartir**.
4. Repetir el ciclo con leche de avena en el primer lugar. Este cambio permite distinguir una selección conservada de una vuelta a los valores iniciales.

| Momento | Consumos por lugar | Total en pantalla | Reparto igualitario |
| --- | --- | ---: | ---: |
| Dos | $3.150 + $2.650 | $5.800 | $2.900 |
| Tres | $3.150 + $2.650 + $2.950 | $8.750 | ≈ $2.916,67 |
| Otra vez dos | $3.150 + $2.650 | $5.800 | $2.900 |

El primer lugar mantuvo el latte suave y el croissant. El segundo mantuvo el cappuccino y el tostado de jamón y queso. La limonada con menta y la tarta de frutas explican los $2.950 del tercer lugar. El reparto en tres se redondea para mostrarlo y el total se calcula con las líneas del pedido.

**Control con avena.** El adicional de $350 se mantuvo durante todo el ciclo. Los totales fueron $6.150, $9.100 y $6.150. En la vuelta, el detalle compartible solo contenía los dos primeros lugares. No se envió ningún mensaje.

## Evidencia por pantalla

Las dos vistas coincidieron en productos, subtotales, total, reparto y texto para compartir. La vista móvil se emuló en Chromium con entrada táctil y densidad 2×. No se ensayó en un teléfono físico.

| Vista | Dos | Tres | Vuelta a dos |
| --- | --- | --- | --- |
| Escritorio · 1440 × 1000 | [Inicio](miga-escritorio-inicio.png) | [Cambio](miga-escritorio-tres.png) | [Final](miga-escritorio-vuelta.png) |
| Móvil · 390 × 844 | [Inicio](miga-movil-inicio.png) | [Cambio](miga-movil-tres.png) | [Final](miga-movil-vuelta.png) |

[![Vista de escritorio al agregar el tercer desayuno](miga-escritorio-tres.png)](miga-escritorio-tres.png)

**Punto a aclarar al capacitar.** «Armá tu desayuno» abre una mesa individual. La guía empieza con el acceso directo a «Para compartir» y el nombre exacto del botón para dos. Si alguien ve un solo lugar, puede elegir **2** en «¿Para cuántos?».

**Comprobación del 30/12/2026.** Abrí la mesa individual y seleccioné **2** sin volver a la portada. Se recuperaron los mismos desayunos por $3.150 y $2.650, con un total de $5.800. El recorrido automatizado también comparó el texto para compartir en escritorio y móvil emulado. La guía ahora incluye ese atajo.

Si el tercer lugar siguiera en el detalle, conservaría la captura de la mesa y el texto de la propuesta. Ese contraste permite ubicar si falló la selección o la preparación del resumen.

[Resultados de ambas vistas](../pruebas/observaciones.json) · [Prueba reproducible](../pruebas/README.md)
