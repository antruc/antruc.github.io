<script>
  import Project from '#lib/Project.svelte'

  const ask = '¿Se puede automatizar el trabajo SIG con una IA, en español?'

  const repo = 'https://github.com/antruc/geophis'
  const doc = `${repo}/blob/main/src/geophis/GEOPHIS.md`

  const tagline =
    'Librería de Python con una función en español por cada tarea SIG, del shapefile y el MDE a curvas de nivel, clases de pendiente, cuencas y superficies en hectáreas. Scripts que se leen como la tarea y que una IA puede escribir por ti.'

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

  const about = [
    [
      'Cubre',
      'Vector y tabla: convertir entre shp, gpkg, geojson, gpx, kml, kmz, CSV y Excel, también archivos con puntos, líneas y polígonos mezclados. Curvas de nivel y pendiente por clases desde un MDE de terreno o desde una carta de curvas, índices de vegetación, rutas, hidrología y Sentinel-2 sin cuenta ni token.'
    ],
    [
      'Te protege de',
      'Cargar la cartografía estatal entera para un predio chico, capas en CRS distintos, superficies viejas después de recortar, huecos entre clases y terreno inventado donde el MDE no tiene dato.'
    ],
    [
      'Cifras',
      'Si el MDE sale de curvas, resolución, umbrales y superficie mínima se miden de tus datos. Con un MDE ya hecho, la resolución la declaras tú. La consola dice de dónde salió cada número.'
    ],
    ['Errores', 'En español, con qué falló y cómo arreglarlo.'],
    [
      'Úsala cuando',
      'Repites el mismo proceso en cada predio, o cambia un dato y hay que rehacer las curvas, la pendiente y las superficies.'
    ],
    [
      'Lo que no hace',
      'No lee nubes de puntos LAS/LAZ, no clasifica imágenes de satélite, no geocodifica direcciones y no se conecta con QGIS ni ArcGIS. Por su cuenta solo usa internet para bajar Sentinel-2 desde Earth Search; también lee un ráster remoto si le das su URL.'
    ]
  ]

  const ld = {
    '@type': 'SoftwareSourceCode',
    codeRepository: repo,
    programmingLanguage: 'Python',
    runtimePlatform: 'Python 3.11 a 3.14',
    license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
    keywords:
      'SIG, GIS, forestal, geopandas, rasterio, MDE, curvas de nivel, pendiente, cuencas',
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
  <img
    class="logo"
    src="/img/geophis/logo.svg"
    alt="Logo de geophis"
    width="267"
    height="267"
  />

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
  <p>
    <strong>¿Necesitas una app simple para convertir archivos?</strong>
    <a href="/nahual/">Nahual</a> usa geophis para pasar de shp a kml, de gpx a shp,
    de Excel a kmz y más, en Windows y Linux, sin escribir código.
  </p>

  <h2 id="instalacion">Instalación</h2>
  <pre><code>{install}</code></pre>
  <ul>
    <li>
      Requiere Python 3.11 a 3.14. Python 3.15 todavía no: pyogrio y
      scikit-image no tienen versión estable para 3.15. Por debajo usa
      geopandas, rasterio y otras librerías, que se instalan solas.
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
      Pide la tarea en lenguaje normal, por ejemplo: "del MDE del predio, saca
      las curvas cada 5 m y clasifica la pendiente en 0 a 15, 15 a 30 y más de
      30 %". Lo que decides tú (rangos, escala, equidistancia) va en el pedido;
      lo que se puede medir, como la zona UTM, lo mide el script. Si falta una
      decisión, la IA pregunta antes de escribir código.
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
    a <code>~/.claude/skills/</code> en Claude Code, a
    <code>~/.agents/skills/</code> en Codex, o a <code>.agents/skills/</code>
    dentro de tu carpeta de trabajo en Cursor, Gemini CLI y Copilot.
  </p>

  <h2>Ejemplo</h2>
  <pre><code>{example}</code></pre>

  <h2>Documentación</h2>
  <ul>
    <li>
      <a href={doc} target="_blank">GEOPHIS.md</a>: la referencia completa, para
      personas y para IA. Todas las funciones con su firma, las reglas y las
      recetas de curvas de nivel, pendiente e hidrología.
    </li>
    <li>
      <a href="{repo}/blob/main/docs/API.md" target="_blank">API.md</a>: índice
      para buscar una función por nombre.
    </li>
    <li>
      <a href="{repo}/tree/main/ejemplos" target="_blank">ejemplos</a>: scripts
      completos de caminos, hidrología, curvas de nivel desde un MDE y MDE desde
      curvas.
    </li>
    <li>
      <a href="{repo}/blob/main/docs/NORMAS.md" target="_blank">NORMAS.md</a>:
      opcional. Un ejemplo de normas de trabajo para que la IA siga las de tu
      equipo: dónde entregar los scripts, cómo nombrarlos y cuándo correr el
      proceso. Se adapta y se pega en las instrucciones del proyecto, o se
      guarda como AGENTS.md con un agente. En Claude Code anterior a 2.1.277, o
      si ya hay un CLAUDE.md en esa carpeta o más arriba, agrega la línea
      <code>@AGENTS.md</code> a su CLAUDE.md.
    </li>
    <li>
      <a href="{repo}/blob/main/docs/DECISIONES.md" target="_blank"
        >DECISIONES.md</a
      >: las mediciones que justifican cada regla.
    </li>
  </ul>
</Project>

<style>
  .logo {
    display: block;
    margin-inline: auto;
  }
</style>
