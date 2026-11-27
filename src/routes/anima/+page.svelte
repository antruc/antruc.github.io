<script>
  import Project from '#lib/Project.svelte'

  const repo = 'https://github.com/antruc/anima'

  const features = [
    [
      'Privada y sin conexión',
      'Las imágenes nunca salen de la computadora. Sin internet, cuentas ni analíticas.'
    ],
    [
      'Animales y personas',
      'MegaDetector v6 está entrenado con fotos de cámaras trampa de muchos ecosistemas. Los vehículos se ignoran.'
    ],
    [
      'Fotos y videos',
      'JPG, PNG, TIFF, WEBP, MP4, AVI, MOV y más. Los videos se revisan a un cuadro por segundo.'
    ],
    [
      'Segura',
      'Copia los archivos, nunca los mueve, y conserva las fechas originales. No sobrescribe nada.'
    ],
    [
      'Simple',
      'Elige o arrastra una carpeta, elige el destino y presiona Procesar.'
    ],
    ['Bilingüe', 'Interfaz en español o inglés, según el idioma del sistema.']
  ]

  const ld = {
    '@type': 'SoftwareApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows, Linux',
    downloadUrl: `${repo}/releases`,
    license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    keywords:
      'cámaras trampa, fototrampeo, fotos vacías, MegaDetector, fauna, sin conexión',
    sameAs: [repo]
  }
</script>

<Project
  name="Anima"
  tagline="Ordena fotos y videos de cámaras trampa: se queda solo con los que tienen un animal o una persona y deja fuera los disparos vacíos. Funciona sin conexión en tu computadora con MegaDetector v6."
  tags={['Windows y Linux', 'Sin conexión', 'GPL-3.0 o posterior']}
  links={[
    { label: 'Descargar', href: `${repo}/releases` },
    { label: 'Ver código', href: repo }
  ]}
  {features}
  {ld}
>
  {#snippet demo()}
    <div class="shots">
      <img
        src="/img/anima/anima-linux.png"
        alt="Ventana de Anima en Linux con los botones Input, Output y Process"
        width="454"
        height="273"
      />
      <img
        src="/img/anima/anima-windows.png"
        alt="Ventana de Anima en Windows con los botones Input, Output y Process"
        width="454"
        height="273"
      />
    </div>
  {/snippet}

  <h2>Cuándo usarla</h2>
  <p>
    El sensor de una cámara trampa también se dispara con ramas, pasto movido
    por el viento, manchas de sol o aire caliente. Una tarjeta puede traer
    muchas más fotos vacías que avistamientos reales.
  </p>
  <ul>
    <li>La cámara se dispara por error y llena la tarjeta de fotos vacías.</li>
    <li>
      Tienes muchas cámaras o temporadas mezcladas y solo quieres las fotos
      donde hay algo.
    </li>
    <li>
      Necesitas una primera revisión antes de identificar especies a mano o con
      otra herramienta.
    </li>
  </ul>

  <h2>Cómo se usa</h2>
  <ol>
    <li>
      Presiona <strong>Entrada</strong> y elige la carpeta con las fotos y videos,
      o arrástrala a la ventana.
    </li>
    <li>
      Presiona <strong>Salida</strong> y elige una carpeta de destino distinta, de
      preferencia vacía.
    </li>
    <li>
      Presiona <strong>Procesar</strong> y sigue el avance archivo por archivo.
    </li>
    <li>
      Cuando diga <strong>Listo</strong>, abre la carpeta de destino: solo tiene
      los archivos con fauna o personas.
    </li>
  </ol>

  <h2>Instalación</h2>
  <p>
    Descarga el instalador para Windows o Linux desde
    <a href="{repo}/releases" target="_blank">GitHub</a>. Incluye Python, el
    modelo y todas las dependencias: no hay que instalar nada más.
  </p>

  <h2>Limitaciones</h2>
  <ul>
    <li>
      Solo procesa los archivos de la carpeta de entrada, no sus subcarpetas.
      Para varias tarjetas, procesa cada carpeta hacia la misma salida.
    </li>
    <li>
      Prefiere no perder ningún animal, así que algunas fotos vacías se copian
      igual.
    </li>
    <li>
      Puede pasar por alto animales muy pequeños, lejanos o muy ocultos. No
      identifica especies.
    </li>
    <li>
      Usa solo el procesador: muchas horas de video tardan. No hay versión para
      macOS.
    </li>
  </ul>

  <h2>Documentación</h2>
  <ul>
    <li>
      <a href="{repo}#readme" target="_blank">README</a>: uso, compilación, cómo
      detecta y cómo ajustar la sensibilidad.
    </li>
    <li>
      <a href="https://github.com/microsoft/CameraTraps" target="_blank"
        >MegaDetector</a
      >: el modelo de detección, de Microsoft AI for Good.
    </li>
  </ul>
</Project>

<style>
  .shots {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: var(--space-4);
  }
</style>
