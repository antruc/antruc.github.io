<script>
  import Project from '#lib/Project.svelte'

  const ask = '¿Tienes puntos de GPS en un Excel y te piden un KMZ?'

  const repo = 'https://github.com/antruc/nahual'

  const features = [
    [
      'Ocho formatos',
      'Lee y escribe shp, gpkg, geojson, kml, kmz, gpx, csv y Excel (.xlsx). Si el archivo mezcla puntos, líneas y polígonos, guarda uno por tipo.'
    ],
    [
      'Cambia la geometría',
      'Une puntos en líneas o polígonos, uno por predio o recorrido, y saca los vértices o el centro de cada entidad.'
    ],
    [
      'Sin códigos EPSG',
      'Las coordenadas en grados se toman como WGS84. Si están en metros y el archivo no dice su sistema, eliges la zona UTM de un menú.'
    ],
    [
      'Avisa lo que se pierde',
      'Si una fila no tenía coordenadas, o un campo o una geometría no cabe en el formato, lo dice al terminar.'
    ],
    [
      'Nunca sobrescribe',
      'Si el archivo ya existe, guarda el nuevo con un número y lo avisa antes de convertir.'
    ],
    [
      'Sin conexión y en español',
      'Sin internet ni cuentas. Los errores salen en español y dicen qué falló.'
    ]
  ]

  const ld = {
    '@type': 'SoftwareApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows, Linux',
    downloadUrl: `${repo}/releases`,
    license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    keywords:
      'convertir archivos SIG, shp a kmz, Excel a kml, gpx a shp, geojson, gpkg, sin conexión',
    sameAs: [repo]
  }
</script>

<Project
  name="Nahual"
  tagline="Convierte archivos SIG entre shp, gpkg, geojson, kml, kmz, gpx, csv y Excel en segundos. Una app de escritorio ligera y simple, para estudiantes y profesionales."
  tags={['Windows y Linux', 'Sin conexión', 'GPL-3.0 o posterior']}
  links={[
    { label: 'Descargar', href: `${repo}/releases` },
    { label: 'Ver código', href: repo }
  ]}
  {features}
  {ld}
>
  <h2>Cómo se usa</h2>
  <p>
    <strong>{ask}</strong>
    Nahual pasa el archivo al formato que necesitas sin abrir un proyecto en un programa
    SIG. La conversión la hace <a href="/geophis/">geophis</a>.
  </p>
  <ol>
    <li>
      Presiona <strong>Entrada</strong> y elige el archivo, o arrástralo a la ventana.
    </li>
    <li>
      Elige el formato en <strong>Salida como</strong>. Aparecen solo los campos
      que tu archivo necesita: capa, columnas X/Y, zona UTM o geometría.
    </li>
    <li>
      Si cambias la <strong>Geometría</strong>, revisa
      <strong>Agrupar por</strong>, <strong>Forma</strong> y
      <strong>Ordenar por</strong> cuando aparezcan.
    </li>
    <li>
      Revisa la <strong>Carpeta</strong> de destino. Por defecto es la del archivo
      de entrada.
    </li>
    <li>
      Presiona <strong>Convertir</strong>. Cuando diga <strong>Listo</strong>,
      presiona <strong>Abrir carpeta</strong>.
    </li>
  </ol>

  <h2>Instalación</h2>
  <p>
    Descarga el instalador para Windows (.msi) o Linux (.deb) desde
    <a href="{repo}/releases" target="_blank">GitHub</a>. El de Windows incluye
    Python y todas las dependencias: no hay que instalar nada más. El de Linux
    usa el Python del sistema, así que solo sirve en la distro y versión para la
    que se construyó.
  </p>
  <ul>
    <li>
      En Windows, SmartScreen avisa al instalar porque el instalador no está
      firmado.
    </li>
    <li>
      El primer arranque en Windows puede tardar de 10 a 20 segundos, mientras
      Microsoft Defender revisa los archivos nuevos.
    </li>
  </ul>

  <h2>Limitaciones</h2>
  <ul>
    <li>
      Convierte un archivo a la vez, y una conversión en curso no se puede
      cancelar.
    </li>
    <li>
      GPX no admite polígonos y solo guarda los campos de su formato, como
      nombre, descripción y elevación. De GPX a GPX se copia todo.
    </li>
    <li>
      CSV y Excel guardan la tabla de una sola capa, con las coordenadas si es
      de puntos. De un Excel se lee solo la primera hoja, con el encabezado en
      la primera fila.
    </li>
    <li>
      Para cambiar la geometría, elige una capa: la opción
      <strong>Todo (un archivo por tipo)</strong> no la cambia.
    </li>
    <li>
      Si tus datos están en NAD27 y dejas WGS84 en el menú de datum, quedan unos
      200 m desplazados. La app no lo puede notar.
    </li>
    <li>No lee .xls, dxf, gml ni gdb. No hay versión para macOS.</li>
  </ul>

  <h2>Ejemplo</h2>
  <div class="shots">
    <img
      src="/img/nahual/nahual-linux.png"
      alt="Ventana de Nahual en Linux con los botones Entrada, Carpeta y Convertir y el menú Salida como"
      width="454"
      height="273"
    />
    <img
      src="/img/nahual/nahual-windows.png"
      alt="Ventana de Nahual en Windows con los botones Entrada, Carpeta y Convertir y el menú Salida como"
      width="454"
      height="273"
    />
  </div>

  <h2>Documentación</h2>
  <ul>
    <li>
      <a href="{repo}#readme" target="_blank">README</a>: formatos, cambios de
      geometría, compilación y limitaciones.
    </li>
    <li>
      <a href="/geophis/">geophis</a>: la librería de Python que hace la
      conversión, para automatizarla con scripts.
    </li>
  </ul>
</Project>
