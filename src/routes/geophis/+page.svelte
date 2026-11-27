<script>
  import Project from '#lib/Project.svelte'

  const repo = 'https://github.com/antruc/geophis'
  const doc = `${repo}/blob/main/src/geophis/GEOPHIS.md`

  const tagline =
    'Una función en español por cada tarea SIG del trabajo forestal y territorial, del shapefile y las curvas de nivel a las hectáreas por clase. Scripts que se leen como la tarea y que una IA puede escribir por ti.'

  const example = `import geophis as geo

predio = geo.cargar("predio.shp")
EPSG_UTM = geo.detectar_utm(predio)                    # la zona UTM se mide, no se teclea
predio = geo.reproyectar(predio, EPSG_UTM)             # UTM: distancias en metros
predio = geo.calcular_superficie(predio, campo="SUP")  # hectáreas por polígono
print(geo.superficie_total_ha(predio), "ha")
geo.guardar(predio, "predio_utm.shp")`

  const cli = `geophis predio.shp kmz          # crea predio.kmz
geophis ruta.gpx shp            # crea ruta.shp
geophis a.shp b.shp c.shp kmz   # varios a la vez`

  const features = [
    [
      'Vector y tabla',
      'Carga y guarda shp, gpkg, geojson, gpx, kml, kmz, CSV y Excel. Recorta, disuelve, une y calcula superficies.'
    ],
    [
      'Ráster y terreno',
      'Modelo de elevación desde curvas de nivel, pendiente, clases por rangos sin moteado, índices de vegetación y rutas sobre el terreno.'
    ],
    [
      'Hidrología',
      'Flujo, red de drenaje, orden de cauces, cuencas y microcuencas.'
    ],
    [
      'Sentinel-2',
      'La imagen más limpia de una temporada sobre el predio, sin cuenta ni token, con la cita obligatoria y una lámina de revisión.'
    ],
    [
      'Cifras defendibles',
      'Resolución, umbrales y superficie mínima se miden de tus datos o salen de lo que declaras. La consola dice de dónde salió cada número.'
    ],
    [
      'Errores que no pasan en silencio',
      'Alinea capas en CRS distintos, avisa si la superficie ya no corresponde, mide los huecos entre clases y no inventa terreno fuera de las curvas.'
    ]
  ]

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: 'geophis',
    description: tagline,
    url: 'https://antruc.dev/geophis/',
    codeRepository: repo,
    programmingLanguage: 'Python',
    runtimePlatform: 'Python 3.11 a 3.14',
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    inLanguage: 'es',
    keywords:
      'SIG, GIS, forestal, geopandas, rasterio, MDE, pendiente, cuencas',
    sameAs: ['https://pypi.org/project/geophis/'],
    author: {
      '@type': 'Person',
      name: 'Antonio Rubio Castañeda',
      url: 'https://antruc.dev/'
    }
  }
</script>

<Project
  name="geophis"
  {tagline}
  tags={['Python 3.11 a 3.14', 'API en español', 'GPL-3.0']}
  links={[
    { label: 'Instalar', href: '#instalacion' },
    { label: 'Ver en PyPI', href: 'https://pypi.org/project/geophis/' },
    { label: 'Ver código', href: repo }
  ]}
  {features}
  {ld}
>
  <h2>Úsala con IA</h2>
  <p>
    Pídele la tarea a Claude, ChatGPT u otro asistente en español y te devuelve
    un script de geophis que corres en tu equipo con tus propios datos.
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
    lo corre y lee la salida por su cuenta. Requiere Node.js 22.20 o superior.
  </p>
  <pre><code>npx skills add antruc/geophis -g</code></pre>

  <h2 id="instalacion">Instalación</h2>
  <pre><code>pip install geophis</code></pre>
  <ul>
    <li>
      Requiere Python 3.11 a 3.14. Por debajo usa geopandas y rasterio, que se
      instalan solos.
    </li>
    <li>
      En Windows, si <code>pip</code> no se reconoce, usa
      <code>py -m pip install geophis</code>.
    </li>
    <li>
      Si tienes ArcGIS o QGIS, instálala en un Python propio de python.org: sus
      librerías de GDAL pueden chocar.
    </li>
  </ul>
  <p>
    También instala un comando de consola que convierte capas entre formatos sin
    abrir Python:
  </p>
  <pre><code>{cli}</code></pre>

  <h2>Lo que no hace</h2>
  <p>
    No clasifica imágenes de satélite, no geocodifica direcciones y no se
    conecta con QGIS ni ArcGIS. Solo usa internet para bajar Sentinel-2 desde
    Earth Search.
  </p>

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
      <a href="{repo}/blob/main/docs/DECISIONES.md" target="_blank"
        >DECISIONES.md</a
      >: las mediciones que justifican cada regla.
    </li>
  </ul>
</Project>
