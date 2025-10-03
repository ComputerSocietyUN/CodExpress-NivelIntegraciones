<h1>CodExpress — Nivel Sistemas e Integraciones</h1>
<p><strong>Tiempo:</strong> 3 horas · <strong>Meta:</strong> completar <u>7 u 8 mini-retos</u> y, si te alcanza, una <u>app integrada (código 4900)</u> que reutilice tus propios módulos. Lenguajes: <strong>Python</strong>, <strong>JavaScript (Node ≥18)</strong> o <strong>Java (≥11)</strong>.</p>

<h2>Flujo de trabajo (fork &amp; PR)</h2>
<ol>
  <li>Haz <em>fork</em> y clónalo.</li>
  <li>Usa un <strong>&lt;ALIAS&gt;</strong> sin espacios ni acentos (tu usuario de GitHub o <code>nombre-apellido</code> en minúsculas).</li>
  <li>Cada mini-reto va en un archivo con <strong>nombre exacto</strong>: <code>&lt;CODIGO_RETO&gt;_&lt;ALIAS&gt;_v&lt;N&gt;.&lt;ext&gt;</code> (ej.: <code>4004_carlos-perez_v1.py</code> o <code>4004_carlos-perez_v1.js</code>).</li>
  <li>Si haces la app, crea <code>4900_&lt;ALIAS&gt;_app/</code> con <code>README.md</code> (cómo ejecutar), y si quieres <code>src/</code> y <code>requirements.txt</code>/<code>package.json</code>/<code>pom.xml</code>.</li>
  <li>Abre un Pull Request a <code>main</code> titulado: <strong>&lt;ALIAS&gt; — Entrega Nivel Integraciones</strong>.</li>
</ol>

<hr/>

<h2>Códigos</h2>
<ul>
  <li><strong>Mini-retos:</strong> 4001–4008 (elige 7 u 8).</li>
  <li><strong>App integrada:</strong> 4900 (<em>Service Stitcher</em>).</li>
</ul>
<p><strong>Nombre de archivo obligatorio:</strong> <code>&lt;CODIGO_RETO&gt;_&lt;ALIAS&gt;_v&lt;N&gt;.&lt;ext&gt;</code></p>

<hr/>

<h2>Mini-retos (entrega 7 u 8)</h2>
<p>Usa <strong>solo librerías estándar</strong> del lenguaje. Al final de cada archivo incluye, en comentarios, <strong>3 pruebas</strong> (entrada → salida esperada). La salida se compara <strong>literalmente</strong>. Donde se pida módulo/primitive específico, <u>debes usarlo</u>.</p>

<table>
  <thead>
    <tr><th>Código</th><th>Nombre</th><th>Requisitos de integración</th><th>Entrada / Salida</th><th>Archivo</th><th>Docs útiles</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>4001</strong></td><td>CRUD usuarios (almacenamiento local)</td><td>Python: <strong>sqlite3</strong>. Node: <strong>fs</strong> JSON con escritura atómica (tmp → rename). Java: JSON plano con <strong>Files</strong> + <strong>Paths</strong> (atómico). Campos: <code>id,nombre,email,rol</code>. Comandos: <code>ADD</code>/<code>GET</code>/<code>DEL</code>/<code>LIST</code>. Email duplicado → <code>ERROR:DUP</code>. Formato LIST ordenado por <code>id</code>.</td><td>Líneas de comandos por stdin. Salida: registros como <code>id,nombre &lt;email&gt; rol</code> o errores exactos.</td><td><code>4001_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: sqlite3 · Node: fs · Java: java.nio.file</td></tr>
    <tr><td><strong>4002</strong></td><td>Cliente HTTP (monedas) con <em>backoff</em></td><td>Haz <strong>GET</strong> a un <em>mock local</em> (tú mismo puedes lanzar <code>python -m http.server</code> o usar archivos). Python: <strong>urllib.request</strong>, Node: <strong>fetch</strong> nativo, Java: <strong>HttpClient</strong>. Si 429/503: <strong>exponential backoff + jitter</strong> (semilla <code>--seed</code> para reproducir). Imprime conversión <code>amount from→to = total</code>.</td><td>Entrada: <code>amount from to</code> y ruta del JSON <em>mock</em> (archivo o http://localhost). Salida exacta en una línea.</td><td><code>4002_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: urllib.request · Java: java.net.http</td></tr>
    <tr><td><strong>4003</strong></td><td>Webhook verifier (HMAC-SHA256)</td><td>Verifica petición simulada: lee <code>body</code> (JSON) y header <code>X-Sign</code> (hex). Calcula HMAC con una <strong>SECRET</strong> (por env <code>SECRET</code> o parámetro) usando <strong>hmac/crypto/Mac</strong>. Si coincide: imprime <code>OK</code>, si no: <code>INVALID</code>. Rechaza timestamp fuera de ±5 min si el body trae <code>ts</code>.</td><td>Entrada: archivo con JSON y header simulado. Salida: <code>OK</code> o <code>INVALID</code>.</td><td><code>4003_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: hmac/hashlib · Node: crypto · Java: javax.crypto.Mac</td></tr>
    <tr><td><strong>4004</strong></td><td>JWT-like HS256 (parse + verify)</td><td>Sin librerías externas: parsea <code>header.payload.signature</code> en Base64URL, verifica <strong>HS256</strong> con <strong>HMAC-SHA256</strong> y SECRET. Valida <code>exp</code> ≥ now y <code>aud</code> igual al esperado (parámetro). Imprime <code>sub=...</code> y <code>role=...</code> si es válido; si no, <code>INVALID</code>.</td><td>Entrada: token y SECRET (y aud esperado). Salida: <code>sub=... role=...</code> o <code>INVALID</code>.</td><td><code>4004_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: base64/json/hmac · Node: Buffer/crypto · Java: Base64/Mac</td></tr>
    <tr><td><strong>4005</strong></td><td>ETL CSV→JSON con esquema</td><td>Lee CSV (stdin o archivo), valida campos requeridos y tipos (implementa <em>mini-schema</em> tú mismo: required, tipo, rango). Si una fila no cumple, imprímela en <code>ERR</code> con motivo. Salida principal: JSON array válido en stdout (solo filas válidas).</td><td>Entrada: CSV con encabezados y un esquema simple (p.ej., archivo .schema.json). Salida: JSON en una línea y, en stderr o prefijo <code>ERR:</code>, los errores.</td><td><code>4005_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: csv/json · Node: fs/stream · Java: java.io</td></tr>
    <tr><td><strong>4006</strong></td><td>Rate limiter (token bucket)</td><td>Implementa <strong>token bucket</strong> (capacidad C, tasa R tps). Procesa una secuencia de timestamps y decide <code>ALLOW</code>/<code>DROP</code>. Debe ser determinista. Reporta uso final (tokens restantes).</td><td>Entrada: <code>C R</code> y luego timestamps (seg). Salida: por línea <code>ALLOW</code>/<code>DROP</code>; al final <code>tokens=...</code>.</td><td><code>4006_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>—</td></tr>
    <tr><td><strong>4007</strong></td><td>Orquestador de tareas (secuencial + paralelo)</td><td>Lee una lista de “tareas” (archivo con pasos con duración simulada en ms). Ejecuta secuencial y en “paralelo controlado” (máx N concurrentes). Mide <code>t_total</code> para ambos modos. Python: <strong>threading</strong>/<strong>concurrent.futures</strong> (sin <em>asyncio</em>), Node: <em>Promise</em> con <em>pool</em> simple, Java: <strong>ExecutorService</strong>. Determinista con semilla para jitter opcional.</td><td>Entrada: JSON de tareas y <code>N</code>. Salida: <code>seq=...ms</code> y <code>par(N)=...ms</code>.</td><td><code>4007_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: threading/concurrent · Java: java.util.concurrent</td></tr>
    <tr><td><strong>4008</strong></td><td>Cache HTTP de archivos (ETag/Last-Modified)</td><td>Dado un archivo estático servido localmente (o ruta), simula peticiones condicionales: guarda <code>ETag</code> (hash SHA-256 del contenido) y <code>Last-Modified</code> (mtime). Si el contenido no cambia, responde <code>304</code>; si cambia, <code>200</code> y actualiza metadatos. No usar frameworks; solo stdlib.</td><td>Entrada: ruta de archivo y secuencia de “peticiones”. Salida: una línea por petición con <code>200</code>/<code>304</code> y headers relevantes.</td><td><code>4008_&lt;ALIAS&gt;_v1.(py|js|java)</code></td><td>Py: hashlib/os · Node: fs/crypto · Java: Files/MessageDigest</td></tr>
  </tbody>
</table>

<h3>Requisitos mínimos por mini-reto</h3>
<ul>
  <li><strong>E/S exacta</strong> (comparación literal).</li>
  <li><strong>3 pruebas</strong> (entrada → salida) en comentarios al final del archivo.</li>
  <li><strong>Solo librería estándar</strong> (sin paquetes externos).</li>
  <li><strong>Nomenclatura exacta</strong> del archivo. Nombre incorrecto: −5%.</li>
  <li>Donde se pida: <strong>semilla</strong> reproducible (<code>--seed</code>) y manejo de errores con mensajes exactos (<code>ERROR:...</code>).</li>
</ul>

<hr/>

<h2>App integrada (4900) — Service Stitcher</h2>
<table>
  <thead>
    <tr><th>Código</th><th>Debe reutilizar</th><th>Qué agrega</th><th>Entregables</th><th>Puntaje máx.</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>4900</strong></td><td>4001, 4002, 4003, 4004, 4005 (y opcional 4006/4007/4008)</td><td>CLI que: (1) gestiona usuarios; (2) consume “APIs” desde <em>mocks</em> con <strong>backoff</strong>; (3) verifica <strong>webhooks</strong> HMAC; (4) valida <strong>tokens</strong> HS256; (5) realiza <strong>ETL</strong> CSV→JSON; (6) opcionalmente rate-limita y cachea recursos estáticos. Todo con <u>módulos reutilizados</u> de tus mini-retos.</td><td>Carpeta <code>4900_&lt;ALIAS&gt;_app/</code> con <code>README.md</code> (comandos), <code>src/</code>, y carpeta <code>mocks/</code> (JSON de ejemplo). Incluye un demo reproducible con <code>--seed</code> y un script de prueba (<code>run_demo.*</code>).</td><td><strong>260</strong></td></tr>
  </tbody>
</table>
<ul>
  <li>Reutiliza tus módulos: impórtalos tal cual o muévelos a <code>src/</code> sin reescribir.</li>
  <li>Variables sensibles (SECRET, AUD) por <code>.env</code> o variables de entorno; no las “quemes”.</li>
  <li>Incluye logs mínimos (timestamp, nivel, acción) sin romper el formato de salida requerido por los retos.</li>
</ul>

<hr/>

<h2>Puntajes — Nivel Integraciones</h2>
<ul>
  <li><strong>Mini-reto (máx. 120 pts)</strong>: funciona (50%) · casos borde / 3 pruebas (20%) · robustez (errores, idempotencia, determinismo) (20%) · claridad (10%).</li>
  <li><strong>App 4900 (máx. 260 pts)</strong>: integración real (50%) · diseño/cohesión (20%) · manejo de errores y configuración (20%) · README/demo reproducible (10%).</li>
</ul>

<h3>Bonificaciones creativas (opcionales, suman — tope +140 pts por equipo)</h3>
<ul>
  <li><strong>GUI/TUI</strong> para 4900 (Tkinter/Swing/Qt/curses) que opere usuarios, ETL y verificación de tokens: <strong>+40 pts</strong>.</li>
  <li><strong>OpenAPI 3.0</strong> (yaml/json) describiendo los “endpoints” de tus mocks + <strong>colección Postman</strong> o <code>httpie</code>/<code>curl</code> scripts: <strong>+25 pts</strong>.</li>
  <li><strong>Dockerfile</strong> simple que ejecute el demo y monte <code>mocks/</code>: <strong>+25 pts</strong>.</li>
  <li><strong>CI</strong> (script de pruebas local, sin servicios externos) que corra tus casos y valide salidas: <strong>+20 pts</strong>.</li>
  <li><strong>Cache/Rate-limit</strong> integrados en 4900 (reuso de 4006/4008) con switches de línea de comandos: <strong>+15 pts</strong>.</li>
  <li><strong>Registro estructurado</strong> (JSON lines) opcional en 4900 sin romper la salida base: <strong>+15 pts</strong>.</li>
</ul>

<hr/>

<h2>Anti-IA desde la consigna (verificación incorporada)</h2>
<ul>
  <li><strong>Stdlib obligatoria</strong>: se evalúa uso de módulos nativos indicados (urllib/HttpClient/hmac/hashlib/sqlite3/fs...).</li>
  <li><strong>Determinismo</strong>: semillas, orden fijo y formatos literales (p. ej., <code>ERROR:...</code>, rutas, headers).</li>
  <li><strong>Seguridad</strong>: verificaciones HMAC/JWT precisas (Base64URL, reloj, audiencias).</li>
  <li><strong>Edición en vivo (≤2 min)</strong> en la defensa: se pedirá cambiar un header, un tiempo de backoff, o la clave HMAC para confirmar autoría.</li>
</ul>

<hr/>

<h2>Checklist final</h2>
<ul>
  <li>7 u 8 mini-retos con nombres correctos: <code>400x_&lt;ALIAS&gt;_vN.(py|js|java)</code>.</li>
  <li>3 pruebas en comentarios por archivo.</li>
  <li>Si hiciste la app: <code>4900_&lt;ALIAS&gt;_app/</code> + <code>README.md</code> + <code>mocks/</code> + demo reproducible.</li>
  <li>PR: <code>&lt;ALIAS&gt; — Entrega Nivel Integraciones</code>.</li>
</ul>

<h2>Documentación</h2>
<p>
  Python: <a href="https://docs.python.org/3/library/urllib.request.html">urllib.request</a> · <a href="https://docs.python.org/3/library/sqlite3.html">sqlite3</a> · <a href="https://docs.python.org/3/library/hmac.html">hmac</a> · <a href="https://docs.python.org/3/library/hashlib.html">hashlib</a> · <a href="https://docs.python.org/3/library/base64.html">base64</a> · <a href="https://docs.python.org/3/library/csv.html">csv</a><br/>
  Node (≥18): <a href="https://nodejs.org/api/globals.html#fetch">fetch</a> · <a href="https://nodejs.org/api/crypto.html">crypto</a> · <a href="https://nodejs.org/api/fs.html">fs</a><br/>
  Java (≥11): <a href="https://docs.oracle.com/en/java/javase/11/docs/api/java.net.http/java/net/http/HttpClient.html">HttpClient</a> · <a href="https://docs.oracle.com/en/java/javase/11/docs/api/java.base/javax/crypto/Mac.html">Mac</a> · <a href="https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/util/Base64.html">Base64</a> · <a href="https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/nio/file/Files.html">Files</a>
</p>
