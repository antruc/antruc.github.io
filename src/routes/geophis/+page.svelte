<script>
  import Project from '#lib/Project.svelte'

  const ask = '¿Se puede automatizar el trabajo SIG con una IA, en español?'

  const repo = 'https://github.com/antruc/geophis'
  const doc = `${repo}/blob/main/src/geophis/GEOPHIS.md`

  const tagline =
    'Librería de Python con una función en español por cada tarea SIG, del trabajo forestal y territorial, del shapefile y las curvas de nivel a las hectáreas por clase. Scripts que se leen como la tarea y que una IA puede escribir por ti.'

  const example = `import geophis as geo

predio = geo.cargar("predio.shp")
EPSG_UTM = geo.detectar_utm(predio)                    # la zona UTM se mide, no se teclea
predio = geo.reproyectar(predio, EPSG_UTM)             # UTM: distancias en metros
predio = geo.calcular_superficie(predio, campo="SUP")  # hectáreas por polígono
print(geo.superficie_total_ha(predio), "ha")
geo.guardar(predio, "predio_utm.shp")`

  const install = `pip install geophis
python -c "import geophis; print(geophis.__version__)"  # comprueba
pip install -U geophis                                   # actualiza`

  const cli = `geophis predio.shp kmz          # crea predio.kmz
geophis ruta.gpx shp            # crea ruta.shp
geophis a.shp b.shp c.shp kmz   # varios a la vez
geophis ayuda`

  const about = [
    [
      'Cubre',
      'Vector y tabla, MDE desde curvas de nivel, pendiente, clases por rangos, índices de vegetación, rutas, hidrología y Sentinel-2.'
    ],
    [
      'Úsala cuando',
      'Repites el mismo proceso en cada predio, o cambia un dato y hay que rehacer el MDE, la pendiente y las superficies.'
    ],
    [
      'Te protege de',
      'Capas en CRS distintos, superficies viejas después de recortar, huecos entre clases y terreno inventado fuera de las curvas.'
    ],
    [
      'Cifras',
      'Resolución, umbrales y superficie mínima se miden de tus datos, y la consola dice de dónde salió cada número.'
    ],
    ['Errores', 'En español, con qué falló y cómo arreglarlo.'],
    [
      'Lo que no hace',
      'No clasifica imágenes de satélite, no geocodifica direcciones y no se conecta con QGIS ni ArcGIS. Solo usa internet para bajar Sentinel-2 desde Earth Search.'
    ]
  ]

  const ld = {
    '@type': 'SoftwareSourceCode',
    codeRepository: repo,
    programmingLanguage: 'Python',
    runtimePlatform: 'Python 3.11 a 3.14',
    license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
    keywords:
      'SIG, GIS, forestal, geopandas, rasterio, MDE, pendiente, cuencas',
    sameAs: ['https://pypi.org/project/geophis/']
  }
</script>

<Project
  name="geophis"
  {tagline}
  tags={['Python 3.11 a 3.14', 'API en español', 'GPL-3.0 o posterior']}
  links={[
    { label: 'Instalar', href: '#instalacion' },
    { label: 'Ver en PyPI', href: 'https://pypi.org/project/geophis/' },
    { label: 'Ver código', href: repo }
  ]}
  {ld}
>
  <h2>Para qué sirve</h2>
  <p>
    Para automatizar el trabajo forestal y territorial que termina en un
    entregable: shapefiles, rásters y cifras de superficie. En vez de repetir
    clics en QGIS o ArcGIS, escribes un script que se lee como la tarea y lo
    vuelves a correr cuando cambia un dato.
  </p>
  <dl>
    {#each about as [label, text] (label)}
      <div>
        <dt>{label}</dt>
        <dd>{text}</dd>
      </div>
    {/each}
  </dl>

  <h2 id="instalacion">Instalación</h2>
  <pre><code>{install}</code></pre>
  <ul>
    <li>
      Requiere Python 3.11 a 3.14. Por debajo usa geopandas, rasterio y otras
      librerías, que se instalan solas.
    </li>
    <li>
      En Windows, si <code>pip</code> no se reconoce, usa
      <code>py -m pip install geophis</code>.
    </li>
    <li>
      Si tienes ArcGIS o QGIS, instala geophis en un Python propio (de
      python.org), no en el que trae ese programa: sus librerías de GDAL pueden
      chocar.
    </li>
  </ul>

  <h2>Úsala con IA</h2>
  <p>
    <strong>{ask}</strong>
    Sí: pídele la tarea a Claude, ChatGPT u otro asistente en lenguaje normal y te
    devuelve un script de geophis que corres en tu equipo con tus propios datos.
  </p>
  <ol>
    <li>
      Sube <a href={doc} target="_blank">GEOPHIS.md</a> como contexto de un proyecto
      en tu asistente. Trae todas las funciones, sus trampas y las reglas de trabajo.
    </li>
    <li>
      Pide la tarea en lenguaje normal, por ejemplo: "recorta las curvas al
      predio, saca el MDE y clasifica la pendiente en 0 a 15, 15 a 30 y más de
      30 %". Si falta una decisión, la IA pregunta antes de escribir código.
    </li>
    <li>
      Corre el script con <code>python mi_script.py</code> y pega la salida de consola
      completa en la conversación. Ahí salen los avisos que la IA necesita para corregir.
    </li>
  </ol>
  <p>
    Con un agente que ejecuta código, como Claude Code, Codex, Cursor, Gemini
    CLI o GitHub Copilot, instala el skill una vez. El agente escribe el script,
    lo corre y lee la salida por su cuenta. El skill lee el GEOPHIS.md del
    paquete instalado, así que siempre corresponde a tu versión de geophis.
    Requiere Node.js 22.20 o superior.
  </p>
  <pre><code>npx skills add antruc/geophis -g</code></pre>
  <p>
    Sin Node.js, copia la carpeta
    <a href="{repo}/tree/main/skills/geophis" target="_blank">skills/geophis</a>
    a <code>~/.claude/skills/</code> en Claude Code o a
    <code>~/.agents/skills/</code> en los demás agentes.
  </p>

  <h2>Comando de consola</h2>
  <p>
    Al instalar geophis también queda un comando que convierte capas entre
    formatos:
  </p>
  <pre><code>{cli}</code></pre>
  <ul>
    <li>Acepta shp, gpkg, geojson, gpx, kml y kmz.</li>
    <li>
      La salida queda en la misma carpeta, con el mismo nombre y la extensión
      nueva.
    </li>
    <li>
      Si la salida ya existe, pregunta antes de sobrescribir. Con
      <code>--si</code> sobrescribe sin preguntar.
    </li>
  </ul>

  <h2>Ejemplo</h2>
  <pre><code>{example}</code></pre>

  <h2>Documentación</h2>
  <ul>
    <li>
      <a href={doc} target="_blank">GEOPHIS.md</a>: la referencia completa, para
      personas y para IA. Todas las funciones con su firma, las reglas y las
      recetas de MDE, pendiente e hidrología.
    </li>
    <li>
      <a href="{repo}/blob/main/docs/API.md" target="_blank">API.md</a>: índice
      para buscar una función por nombre.
    </li>
    <li>
      <a href="{repo}/tree/main/ejemplos" target="_blank">ejemplos</a>: scripts
      completos de caminos, hidrología y MDE.
    </li>
    <li>
      <a href="{repo}/blob/main/docs/NORMAS.md" target="_blank">NORMAS.md</a>:
      opcional. Un ejemplo de normas de trabajo para que la IA siga las de tu
      equipo: dónde entregar los scripts, cómo nombrarlos y cuándo correr el
      proceso. Se adapta y se pega en las instrucciones del proyecto, o se
      guarda como AGENTS.md con un agente.
    </li>
    <li>
      <a href="{repo}/blob/main/docs/DECISIONES.md" target="_blank"
        >DECISIONES.md</a
      >: las mediciones que justifican cada regla.
    </li>
  </ul>
</Project>
