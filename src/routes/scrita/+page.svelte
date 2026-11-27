<script>
  import Project from '#lib/Project.svelte'

  const ask =
    '¿Necesitas pasar a texto una entrevista, una clase o una reunión?'

  const repo = 'https://github.com/antruc/scrita'
  const play = 'https://play.google.com/store/apps/details?id=dev.antruc.scrita'

  const transcript = `Fecha: 2026-10-09 10:32
Duración: 00:42:17
Participantes: Entrevistador, Lucía

[00:00:04] Entrevistador:
Buenos días, gracias por venir. ¿Podría presentarse?

[00:00:09] Lucía:
Claro, mi nombre es...`

  const features = [
    [
      'Privada',
      'El audio nunca sale del teléfono. Sin cuentas, anuncios ni analíticas. Internet solo se usa una vez, para descargar el modelo.'
    ],
    ['Separa hablantes', 'Distingue de 1 a 6 voces y te deja ponerles nombre.'],
    [
      '25 idiomas',
      'Español, inglés y otros 23 idiomas europeos, con puntuación y detección automática del idioma.'
    ],
    [
      'Graba o importa',
      'Graba en la app, abre WAV, MP3, M4A, OPUS y más, o comparte una nota de voz desde WhatsApp.'
    ],
    [
      'En segundo plano',
      'Graba y transcribe con la pantalla apagada, con el avance en una notificación.'
    ],
    [
      'Edita y exporta',
      'Corrige texto y hablantes con deshacer y escucha el audio mientras revisas. Exporta a .txt o a subtítulos .srt.'
    ]
  ]

  const ld = {
    '@type': 'MobileApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Android 11 o superior',
    downloadUrl: `${repo}/releases`,
    installUrl: play,
    license: 'https://spdx.org/licenses/GPL-3.0-or-later.html',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    keywords:
      'transcripción sin conexión, separación de hablantes, entrevistas, Android, Parakeet, sherpa-onnx',
    sameAs: [repo, play]
  }
</script>

<Project
  name="Scrita"
  tagline="Graba una nota de voz, una clase, una reunión o una entrevista y obtén la transcripción, con quién dijo qué cuando hablan varias personas. Todo ocurre en el teléfono, sin nube."
  tags={['Android 11+', 'Sin conexión', 'GPL-3.0 o posterior']}
  links={[
    { label: 'Google Play', href: play },
    { label: 'Descargar APK', href: `${repo}/releases` },
    { label: 'Ver código', href: repo }
  ]}
  {features}
  {ld}
>
  <h2>Cómo se usa</h2>
  <p>
    <strong>{ask}</strong>
    Grábala o abre el audio y Scrita lo transcribe en tu teléfono, separado por persona.
  </p>
  <ol>
    <li>
      Abre la app. La primera vez pide permisos y descarga el modelo de voz
      (unos 670 MB) mientras muestra un tutorial.
    </li>
    <li>
      Toca <strong>Grabar</strong>. Puedes apagar la pantalla o cambiar de app.
    </li>
    <li>
      Toca <strong>Terminar grabación</strong>, abre el audio, toca
      <strong>Transcribir</strong> y elige cuántas personas hablan.
    </li>
    <li>
      Toca <strong>Nombrar personas</strong> y corrige cualquier párrafo tocándolo.
    </li>
    <li>Comparte, copia o guarda la transcripción en Documentos.</li>
  </ol>
  <p>
    Para transcribir un audio que ya tienes, toca
    <strong>Transcribir un archivo de audio</strong> o compártelo a Scrita desde otra
    app.
  </p>

  <h2>Instalación</h2>
  <ul>
    <li>
      Desde <a href={play} target="_blank">Google Play</a>, o el APK para arm64
      en <a href="{repo}/releases" target="_blank">GitHub</a>. Las dos versiones
      están firmadas con llaves distintas: para cambiar de una a otra hay que
      desinstalar primero.
    </li>
    <li>
      Requiere Android 11 o superior y espacio para el modelo de unos 670 MB. La
      app revisa el espacio libre antes de descargarlo y pregunta antes de usar
      datos móviles.
    </li>
    <li>
      Si la grabación se detiene con la pantalla apagada, quita la restricción
      de batería a Scrita. Pasa en algunas marcas, como Xiaomi, Huawei, Oppo,
      Vivo y algunos Samsung.
    </li>
  </ul>

  <h2>Limitaciones</h2>
  <ul>
    <li>
      Cuando dos personas hablan a la vez, el fragmento queda para una sola.
    </li>
    <li>Revisa a mano los números y los nombres propios.</li>
    <li>
      El idioma se detecta en cada frase. A veces una frase sale en otro idioma,
      sobre todo en habla sin pausas.
    </li>
    <li>
      Necesita unos 230 MB de memoria por cada hora de grabación. Solo existe
      para Android.
    </li>
  </ul>

  <h2>Cómo funciona</h2>
  <ol>
    <li>Graba en WAV de 48 kHz directo al disco.</li>
    <li>Separa a los hablantes de toda la grabación con pyannote y TitaNet.</li>
    <li>Divide el audio en frases con Silero VAD para quitar silencios.</li>
    <li>Transcribe cada frase con NVIDIA Parakeet TDT 0.6B v3.</li>
    <li>Asigna cada palabra al hablante del turno con el que más coincide.</li>
  </ol>
  <p>
    Está hecha con Flutter y sherpa-onnx. En el teléfono de pruebas, una hora de
    audio se transcribe en unos 13 minutos.
  </p>

  <h2>Ejemplo</h2>
  <pre><code>{transcript}</code></pre>

  <h2>Documentación</h2>
  <ul>
    <li>
      <a href="{repo}#readme" target="_blank">README</a>: funciones, uso,
      compilación, modelos y limitaciones.
    </li>
    <li>
      <a href="{repo}/blob/main/PRIVACY.md" target="_blank"
        >Política de privacidad</a
      >: qué datos usa la app y por qué.
    </li>
  </ul>
</Project>
