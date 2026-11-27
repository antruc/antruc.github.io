<script>
  import Project from '#lib/Project.svelte'

  const ask =
    '¿Quieres guardar o mandar un archivo que solo abra quien sepa la contraseña?'

  const received = '¿Te mandaron un archivo .tumba?'

  const repo = 'https://github.com/antruc/tumba'
  const npm = 'https://www.npmjs.com/package/tumba'

  const session = `$ tumba -e secrets.pdf
? Password: ********
? Confirm password: ********
File encrypted successfully
3f9a1c07be.tumba created

$ tumba -d 3f9a1c07be.tumba
? Password: ********
File decrypted successfully
secrets.pdf created`

  const usage = `tumba -e foto.jpg                 # cifra
tumba -d 3f9a1c07be.tumba         # descifra
tumba -e foto.jpg -o boveda       # cifra en otra carpeta
tumba -e foto.jpg -i 2000000      # clave más fuerte`

  const features = [
    [
      'Cifrado autenticado',
      'AES-GCM 256. Una contraseña incorrecta o un solo byte alterado hacen fallar el descifrado.'
    ],
    [
      'Clave derivada',
      'PBKDF2-SHA256 con sal aleatoria y 600,000 iteraciones, la recomendación de OWASP.'
    ],
    [
      'Metadatos ocultos',
      'El archivo cifrado tiene un nombre aleatorio. El nombre original viaja cifrado.'
    ],
    [
      'Nunca sobrescribe',
      'Si ya existe un archivo con el mismo nombre, se detiene en vez de reemplazarlo.'
    ],
    [
      'Escrituras cuidadosas',
      'Los archivos solo los lee su dueño, y una escritura fallida no deja archivos a medias.'
    ],
    [
      'Sin criptografía de terceros',
      'Cifra con WebCrypto, integrado en Node.js. Nada se compila al instalar.'
    ]
  ]

  const ld = {
    '@type': 'SoftwareSourceCode',
    codeRepository: repo,
    programmingLanguage: 'JavaScript',
    runtimePlatform: 'Node.js 22 o superior',
    license: 'https://opensource.org/licenses/MIT',
    keywords: 'cifrado de archivos, AES-GCM, PBKDF2, CLI, Node.js, .tumba',
    sameAs: [npm]
  }
</script>

<Project
  name="tumba"
  tagline="Cifra cualquier archivo con una contraseña desde la terminal. AES-GCM 256, el nombre original oculto dentro del archivo cifrado y nada se sobrescribe."
  tags={['Node.js 22+', 'AES-GCM 256', 'MIT']}
  links={[
    { label: 'Instalar', href: '#instalacion' },
    { label: 'Ver en npm', href: npm },
    { label: 'Ver código', href: repo }
  ]}
  {features}
  {ld}
>
  <h2 id="instalacion">Instalación</h2>
  <p>Requiere Node.js 22 o superior.</p>
  <pre><code>npm install -g tumba</code></pre>
  <p>O úsalo una vez sin instalarlo:</p>
  <pre><code>npx tumba -e archivo.png</code></pre>

  <h2>Cómo se usa</h2>
  <p>
    <strong>{ask}</strong>
    Cífralo desde la terminal: tumba pide la contraseña y crea un archivo .tumba con
    nombre aleatorio.
  </p>
  <pre><code>{usage}</code></pre>
  <ul>
    <li>
      La contraseña se pide en pantalla, dos veces al cifrar. Nunca va como
      parámetro, así que no queda en el historial de la terminal.
    </li>
    <li>El archivo original no se toca.</li>
  </ul>
  <p id="archivo-tumba">
    <strong>{received}</strong>
    Es un archivo cifrado con tumba. Su nombre es aleatorio, así que ni el nombre
    ni el tipo revelan lo que contiene. Para abrirlo sin instalar tumba, corre
    <code>npx tumba -d archivo.tumba</code> con la contraseña que se usó al
    cifrarlo, o <code>tumba -d archivo.tumba</code> si ya lo instalaste. El nombre
    original vuelve al descifrar.
  </p>

  <h2>Limitaciones</h2>
  <ul>
    <li>Un archivo a la vez. Para cifrar una carpeta, comprímela primero.</li>
    <li>
      Todo el archivo se carga en memoria: los cercanos a 2 GB fallan, y uno de
      1 GB necesita unos 4 GB de RAM libre.
    </li>
    <li>No hay forma de recuperar una contraseña olvidada. Esa es la idea.</li>
  </ul>

  <h2>Ejemplo</h2>
  <pre><code>{session}</code></pre>

  <h2>Documentación</h2>
  <ul>
    <li>
      <a href="{repo}#readme" target="_blank">README</a>: opciones, formato del
      archivo cifrado y desarrollo.
    </li>
  </ul>
</Project>
