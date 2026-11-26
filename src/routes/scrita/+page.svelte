<script>
  import Project from '#lib/Project.svelte'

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
      'Un solo modelo, NVIDIA Parakeet TDT 0.6B v3, con puntuación y detección del idioma.'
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
      'Corrige texto y hablantes con deshacer, y exporta a .txt o a subtítulos .srt.'
    ]
  ]
</script>

<Project
  name="Scrita"
  tagline="Graba audio y obtén la transcripción, con quién dijo qué cuando hablan varias personas. Todo ocurre en el teléfono, sin nube."
  tags={['Android 11+', 'Flutter', 'sherpa-onnx', 'Sin conexión', 'GPL-3.0']}
  links={[
    {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=dev.antruc.scrita'
    },
    {
      label: 'Descargar APK',
      href: 'https://github.com/antruc/scrita/releases'
    },
    { label: 'Ver código', href: 'https://github.com/antruc/scrita' }
  ]}
  {features}
>
  {#snippet demo()}
    <pre><code>{transcript}</code></pre>
  {/snippet}

  <h2>Cómo funciona</h2>
  <ol>
    <li>Graba en WAV de 48 kHz directo al disco.</li>
    <li>Separa a los hablantes de toda la grabación con pyannote y TitaNet.</li>
    <li>Divide el audio en frases con Silero VAD para quitar silencios.</li>
    <li>Transcribe cada frase con Parakeet TDT 0.6B v3.</li>
    <li>Asigna cada palabra al hablante del turno con el que más coincide.</li>
  </ol>
</Project>
