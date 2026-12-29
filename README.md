# Soporte de aplicaciones y pruebas funcionales

**¿Por qué subió el total si el descuento sigue activo?** En [PULSO](pulso/README.md) un cambio de presentación aumenta el precio de lista en $13.000. Con la promoción vigente, el usuario ve $11.700 más. La prueba también cubre qué pasa al quitar una unidad y volver a sumarla.

[**Ver la respuesta al usuario y las capturas**](pulso/README.md) · [Leer el caso en PDF](pulso/Caso-PULSO.pdf) · [Probar la tienda](https://rafacreadigital.com.ar/landings/pulso/#combos)

[![Trío Pulso con tres productos y el 10 % aplicado, total de $92.250](pulso/pulso-500.png)](pulso/README.md)

## Qué se puede comprobar

| Caso | Pregunta | Evidencia |
| --- | --- | --- |
| [PULSO](pulso/README.md) | ¿Se pierde la promoción al cambiar la creatina? | Cálculo, capturas, respuesta y criterio de derivación. |
| [Miga](miga/README.md) | ¿Se mantienen los desayunos elegidos si cambia la cantidad de personas? | Recorrido en dos tamaños de pantalla y [guía de una página](miga/Guia-Miga.pdf). |
| [SQLite](sql/README.md) | ¿Qué pedido tiene un cobro incorrecto? ¿Hay stock disponible? | Consultas, datos ficticios, resultados CSV y controles. |
| [Postman](api/README.md) | ¿Por qué una combinación de mensaje y respuesta da HTTP 400? | Colección de cinco solicitudes locales, respuestas JSON y 17 comprobaciones. |

## Cómo repetirlo

- **En dos minutos**, abrí [Miga](https://rafacreadigital.com.ar/landings/miga/#compartir), elegí **Armar para dos** y pasá a tres personas. Volvé a dos y comprobá que coincidan los productos, los subtotales y el detalle para compartir. [Ver los resultados](miga/README.md).
- **Con Python y SQLite**, descargá el repositorio y ejecutá `python3 sql/comprobar.py`. Crea la muestra en memoria.
- [Ejecutar las pruebas web con Playwright](pruebas/README.md) o [repetir la colección de Postman](api/README.md).

Las demos son públicas y las compras son ficticias. Las consultas SQL y la API son ejercicios independientes. No hay datos de clientes ni conexiones a sistemas de empresas. Los importes son ejemplos en pesos argentinos al 29 de diciembre de 2026.

**Juan Rafael Romero** · [LinkedIn](https://www.linkedin.com/in/juanrafaelromero/) · [Más proyectos](https://github.com/RafaDev-Code). Prácticas personales preparadas y ejecutadas con ayuda de Codex. El repositorio incluye los pasos, los resultados y los controles para revisarlos de forma independiente.
