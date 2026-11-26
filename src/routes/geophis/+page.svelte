<script>
  import Project from '#lib/Project.svelte'

  const example = `import geophis as geo

predio = geo.cargar("predio.shp")
EPSG_UTM = geo.detectar_utm(predio)
predio = geo.reproyectar(predio, EPSG_UTM)
predio = geo.calcular_superficie(predio, campo="SUP")
print(geo.superficie_total_ha(predio), "ha")
geo.guardar(predio, "predio_utm.shp")`

  const cli = `geophis predio.shp kmz
geophis ruta.gpx shp
geophis a.shp b.shp c.shp kmz`

  const features = [
    [
      'Vector y tabla',
      'Carga y guarda shp, gpkg, geojson, gpx, kml, kmz, CSV y Excel. Recorta, disuelve, une y calcula superficies.'
    ],
    [
      'Ráster y terreno',
      'Modelo de elevación desde curvas de nivel, pendiente, clases por rangos e índices de vegetación.'
    ],
    [
      'Hidrología',
      'Flujo, red de drenaje, orden de cauces, cuencas y microcuencas.'
    ],
    [
      'Sentinel-2',
      'La imagen más limpia de una temporada sobre el predio, sin cuenta ni token.'
    ],
    [
      'Errores que avisan',
      'Reproyecta capas en CRS distintos y avisa de superficies viejas o huecos entre clases.'
    ],
    [
      'Hecha para IA',
      'Con GEOPHIS.md como contexto, Claude o ChatGPT escriben el script a partir de un pedido en español.'
    ]
  ]
</script>

<Project
  name="geophis"
  tagline="Una función en español por cada tarea SIG, del shapefile y las curvas de nivel a las hectáreas por clase. Scripts que se leen como la tarea y que una IA puede escribir por ti."
  tags={['Python 3.11 a 3.14', 'geopandas', 'rasterio', 'GPL-3.0']}
  links={[
    { label: 'Ver en PyPI', href: 'https://pypi.org/project/geophis/' },
    { label: 'Ver código', href: 'https://github.com/antruc/geophis' }
  ]}
  {features}
>
  {#snippet demo()}
    <pre><code>{example}</code></pre>
  {/snippet}

  <h2>Instalación</h2>
  <pre><code>pip install geophis</code></pre>
  <p>
    También instala un comando de consola que convierte capas entre formatos sin
    abrir Python:
  </p>
  <pre><code>{cli}</code></pre>
</Project>
