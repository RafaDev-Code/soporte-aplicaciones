# Postman · Un estilo válido que devuelve 400

[Volver al índice](../README.md) · [Colección importable](soporte.postman_collection.json) · [Resultados JSON](resultados.json) · [Salida de terminal](salida-cli.txt)

Prueba local de [Sales Lead Assistant](https://github.com/RafaDev-Code/sales-lead-assistant/tree/30ca06aabb8c7c625dca3575ad6468a485ae6f00) en modo simulado, independiente de las tiendas. El 29/12/2026 se ejecutaron cinco solicitudes GET y se cumplieron **17 de 17 comprobaciones** en Postman CLI. Se repitieron con Newman, contrastando códigos y cuerpos.

| GET | Esperado | Obtenido | Lectura |
| --- | ---: | ---: | --- |
| `/config` | 200 | 200 | Modo mock, sin uso de OpenAI. |
| `/responder/price_question/direct` | 200 | [200](200.json) | La respuesta pide alcance y plazo. |
| `/responder/price_question/schedule_call` | 400 | [400](400.json) | El estilo existe pero no se admite para esta consulta. |
| `/responder/demo_request/schedule_call` | 200 | 200 | El mismo estilo sí sirve para una demo. |
| `/responder/price_question/no_existe` | 404 | 404 | El identificador de estilo es desconocido. |

**Diagnóstico.** La [regla de la consulta de precio](https://github.com/RafaDev-Code/sales-lead-assistant/blob/30ca06aabb8c7c625dca3575ad6468a485ae6f00/backend/mock_data.py#L19-L28) admite `friendly`, `direct` y `ask_more_data`. La [API valida los dos identificadores y su combinación](https://github.com/RafaDev-Code/sales-lead-assistant/blob/30ca06aabb8c7c625dca3575ad6468a485ae6f00/backend/main.py#L62-L88). En este endpoint, un 400 por combinación inválida es el resultado previsto. Si la interfaz dejara elegir «Agendar llamada» ante una pregunta de precio, revisaría la lista de opciones que muestra.

[Captura del informe 200](informe-200.png) · [Captura del informe 400](informe-400.png). Son vistas del informe generado con resultados de la CLI. Los cuerpos están en los archivos JSON y la salida de texto omite las rutas locales.

## Cómo repetirlo

En una terminal de Linux o macOS con Python 3.12, desde una carpeta de trabajo distinta a este repositorio, levantar el backend local.

```sh
git clone https://github.com/RafaDev-Code/sales-lead-assistant.git
cd sales-lead-assistant
git checkout 30ca06aabb8c7c625dca3575ad6468a485ae6f00
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
APP_MODE=mock OPENAI_API_KEY="" .venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 8765
```

En otra terminal, dentro de esta carpeta `api`, ejecutar la [colección local con Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-run-collection).

```sh
postman collection run soporte.postman_collection.json --no-report-events --bail
```

También podés importar el JSON en Postman y ejecutar la colección completa en orden, empezando por `/config`. La variable `baseUrl` apunta a `http://127.0.0.1:8765`. Se usó Postman CLI 1.104.0. La comprobación de modo detiene la secuencia si la aplicación no está en modo simulado.
