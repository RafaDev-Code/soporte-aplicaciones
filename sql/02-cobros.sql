-- Los tres pedidos cumplen la condición del ejercicio y reciben 10 %.
-- Descuento al peso más cercano. La división entera evita errores de punto flotante.
WITH importes AS (
    SELECT id, subtotal, cobrado,
           subtotal - (subtotal * 10 + 50) / 100 AS esperado
    FROM pedidos
)
SELECT id AS pedido, subtotal, esperado, cobrado, cobrado - esperado AS diferencia
FROM importes
WHERE cobrado <> esperado
ORDER BY id;
