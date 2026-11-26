<script>
  import Project from '#lib/Project.svelte'

  const flow = `Tarjeta SD: 2,431 archivos
  ↓ Anima
Carpeta de salida: 187 archivos con un animal o una persona`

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
</script>

<Project
  name="Anima"
  tagline="Ordena fotos y videos de cámaras trampa: se queda solo con los que tienen un animal o una persona y deja fuera los disparos vacíos. Funciona sin conexión con MegaDetector v6."
  tags={['Windows', 'Linux', 'Python', 'ONNX Runtime', 'GPL-3.0']}
  links={[
    { label: 'Descargar', href: 'https://github.com/antruc/anima/releases' },
    { label: 'Ver código', href: 'https://github.com/antruc/anima' }
  ]}
  {features}
>
  {#snippet demo()}
    <pre><code>{flow}</code></pre>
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

  <h2>Cómo se usa</h2>
  <ol>
    <li>Elige la carpeta con las fotos y videos, o arrástrala a la ventana.</li>
    <li>Elige una carpeta de destino distinta, de preferencia vacía.</li>
    <li>Presiona Procesar y sigue el avance archivo por archivo.</li>
    <li>
      Abre la carpeta de destino: solo tiene los archivos con fauna o personas.
    </li>
  </ol>
  <p>
    Los instaladores para Windows y Linux incluyen Python, el modelo y todas las
    dependencias.
  </p>
</Project>

<style>
  .shots {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: var(--space-4);
  }
</style>
