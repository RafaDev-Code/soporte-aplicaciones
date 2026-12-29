-- Una sola sucursal y un solo momento de corte. Se asignan unidades en orden de turno.
-- Las líneas anteriores consumen stock antes de evaluar la línea actual.
WITH demanda AS (
    SELECT p.id AS pedido, p.turno, d.sku, a.nombre, d.cantidad,
           a.existencia - a.reserva_externa AS libre,
           COALESCE(SUM(d.cantidad) OVER (
               PARTITION BY d.sku ORDER BY p.turno
               ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
           ), 0) AS comprometido
    FROM pedidos AS p
    JOIN detalle AS d ON p.id = d.pedido
    JOIN productos AS a ON a.sku = d.sku
), disponibilidad AS (
    SELECT *, MAX(libre - comprometido, 0) AS disponible
    FROM demanda
)
SELECT pedido, sku, nombre, cantidad AS solicitado, disponible,
       cantidad - disponible AS faltante
FROM disponibilidad
WHERE cantidad > disponible
ORDER BY turno, sku;
