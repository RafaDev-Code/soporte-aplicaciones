-- SQLite. Abrir una base nueva. Importes de prueba en pesos argentinos enteros.
-- La reserva externa ya incluye únicamente compromisos ajenos a A, B y C.
PRAGMA foreign_keys = ON;
BEGIN;
CREATE TABLE pedidos (
    id TEXT PRIMARY KEY NOT NULL,
    turno INTEGER NOT NULL UNIQUE CHECK (turno > 0),
    subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
    cobrado INTEGER NOT NULL CHECK (cobrado >= 0)
) STRICT;
CREATE TABLE productos (
    sku TEXT PRIMARY KEY NOT NULL,
    nombre TEXT NOT NULL,
    precio INTEGER NOT NULL CHECK (precio >= 0),
    existencia INTEGER NOT NULL CHECK (existencia >= 0),
    reserva_externa INTEGER NOT NULL CHECK (reserva_externa BETWEEN 0 AND existencia)
) STRICT;
CREATE TABLE detalle (
    pedido TEXT NOT NULL REFERENCES pedidos(id),
    sku TEXT NOT NULL REFERENCES productos(sku),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    PRIMARY KEY (pedido,sku)
) STRICT;

INSERT INTO pedidos (id,turno,subtotal,cobrado) VALUES
    ('A',1, 89500,80550),
    ('B',2,102500,92250),
    ('C',3,102500,93250);

INSERT INTO productos (sku,nombre,precio,existencia,reserva_externa) VALUES
    ('W900','Proteína vainilla 900 g',48000,5,2),
    ('C300','Creatina 300 g',29000,1,1),
    ('C500','Creatina 500 g',42000,2,0),
    ('S600','Shaker 600 ml',12500,4,1);

INSERT INTO detalle (pedido,sku,cantidad) VALUES
    ('A','W900',1), ('A','C300',1), ('A','S600',1),
    ('B','W900',1), ('B','C500',1), ('B','S600',1),
    ('C','W900',1), ('C','C500',1), ('C','S600',1);
COMMIT;
