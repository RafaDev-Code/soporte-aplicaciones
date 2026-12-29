"""Valida la muestra y sus controles en una base en memoria. Solo usa Python y SQLite."""
from pathlib import Path
import sqlite3
from csv import writer
import sys

directorio = Path(__file__).resolve().parent
def sql(nombre):
    return (directorio / nombre).read_text(encoding='utf8')

def consultar(nombre):
    return db.execute(sql(nombre)).fetchall()

def verificar(real, esperado):
    if real != esperado:
        raise AssertionError(f'Se obtuvo {real!r}. Se esperaba {esperado!r}')

cobros, stock = '02-cobros.sql', '03-stock.sql'
db = sqlite3.connect(':memory:')
db.executescript(sql('01-datos.sql'))
verificar(db.execute('PRAGMA integrity_check').fetchall(), [('ok',)])
verificar(db.execute('PRAGMA foreign_key_check').fetchall(), [])
verificar(db.execute('''SELECT p.id, SUM(d.cantidad), SUM(d.cantidad*a.precio) = p.subtotal
                        FROM pedidos p JOIN detalle d ON p.id=d.pedido
                        JOIN productos a ON a.sku=d.sku
                        GROUP BY p.id ORDER BY p.id''').fetchall(), [('A',3,1),('B',3,1),('C',3,1)])
verificar(consultar(cobros), [('C',102500,92250,93250,1000)])
verificar(consultar(stock), [('A','C300','Creatina 300 g',1,0,1)])
for nombre in (cobros,stock):
    cur = db.execute(sql(nombre))
    cabecera = [c[0] for c in cur.description]
    datos = cur.fetchall()
    print(cabecera, datos)
    if '--csv' in sys.argv:
        with (directorio / nombre.replace('.sql','.csv')).open('w', encoding='utf8', newline='') as f:
            w = writer(f, lineterminator='\n')
            w.writerow(cabecera)
            w.writerows(datos)
# Controles independientes, solo en memoria. No se altera ninguna base guardada.
db.execute("UPDATE pedidos SET cobrado=92250 WHERE id='C'")
db.execute("UPDATE productos SET reserva_externa=0 WHERE sku='C300'")
verificar(consultar(cobros), [])
verificar(consultar(stock), [])
db.execute("UPDATE pedidos SET cobrado=92000 WHERE id='B'")
verificar(consultar(cobros), [('B',102500,92250,92000,-250)])
db.execute("UPDATE productos SET existencia=1 WHERE sku='C500'")
verificar(consultar(stock), [('C','C500','Creatina 500 g',1,0,1)])
db.rollback()
db.close()
print('OK · totales, desvíos en ambos sentidos, reservas y asignación por turno')
