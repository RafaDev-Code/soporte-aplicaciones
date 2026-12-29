# SQLite · Detectar un cobro y una reserva pendiente

[Volver al índice](../README.md) · [Datos ficticios](01-datos.sql) · [Consulta de cobros](02-cobros.sql) · [Consulta de stock](03-stock.sql)

Tres pedidos ficticios reciben un 10 % de descuento. El objetivo es detectar un cobro distinto del esperado y, por separado, revisar si se pueden preparar las unidades pedidas. La muestra se arma en pesos enteros, sin envío ni otros cargos.

## 1. Cobros

| Pedido | Subtotal | Esperado | Cobrado | Diferencia |
| --- | ---: | ---: | ---: | ---: |
| A | $89.500 | $80.550 | $80.550 | $0 |
| B | $102.500 | $92.250 | $92.250 | $0 |
| **C** | **$102.500** | **$92.250** | **$93.250** | **+$1.000** |

El cálculo resta el descuento redondeado al peso más cercano. La consulta filtra las filas en las que lo cobrado difiere de lo esperado, en cualquier dirección. Solo devuelve **C**. El excedente de $1.000 es un dato inventado para la práctica. Para investigar un caso real revisaría el desglose del comprobante, los precios vigentes al momento de la operación y los cargos antes de atribuirlo a un error del sistema.

[Descargar la única fila con diferencia](02-cobros.csv)

## 2. Disponibilidad

El `JOIN` vincula cada pedido con sus líneas y cada línea con su SKU. A las existencias se les restan las reservas externas y lo consumido en turnos anteriores. Así, dos pedidos consecutivos no pueden contar con la misma unidad. Se supone una sola sucursal, pedidos independientes por línea y reserva por orden de ingreso.

| Pedido | Producto | Físico | Reservado fuera de la muestra | Solicitado | Disponible | Faltante |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| A | C300 · Creatina de 300 g | 1 | 1 | 1 | 0 | **1** |

Antes de derivar, confirmaría variante, depósito, hora de actualización y vigencia de la reserva. Si la reserva corresponde a otro pedido activo, el faltante es coherente. Si venció y sigue bloqueando la unidad, enviaría al responsable del inventario el SKU, los movimientos y la hora del último cambio.

[Descargar el faltante](03-stock.csv)

## Repetir y poner a prueba el resultado

Con SQLite 3.37 o posterior y una base nueva, ejecutar en la **misma sesión** los tres archivos numerados. En una terminal desde esta carpeta también funciona lo siguiente.

```sh
cat 01-datos.sql 02-cobros.sql 03-stock.sql | sqlite3 -header -column :memory:
```

Con Python 3 y una versión compatible de SQLite, `python3 comprobar.py` valida los subtotales y ambos resultados en memoria. Con `--csv` también regenera los dos CSV. Los controles adicionales liberan la reserva y corrigen el cobro, simulan un cobro de $250 de menos y prueban dos pedidos contra una sola unidad de 500 g. En ese último escenario B recibe la unidad y el faltante aparece en C.
