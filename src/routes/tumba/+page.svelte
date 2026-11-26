<script>
  import Project from '#lib/Project.svelte'

  const session = `$ tumba -e secrets.pdf
? Password: ********
? Confirm password: ********
File encrypted successfully
3f9a1c07be.tumba created

$ tumba -d 3f9a1c07be.tumba
? Password: ********
File decrypted successfully
secrets.pdf created`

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
</script>

<Project
  name="tumba"
  tagline="Cifra cualquier archivo con una contraseña desde la terminal. AES-GCM 256, el nombre original oculto dentro del archivo cifrado y nada se sobrescribe."
  tags={['Node.js 22+', 'WebCrypto', 'npm', 'MIT']}
  links={[
    { label: 'Ver en npm', href: 'https://www.npmjs.com/package/tumba' },
    { label: 'Ver código', href: 'https://github.com/antruc/tumba' }
  ]}
  {features}
>
  {#snippet demo()}
    <pre><code>{session}</code></pre>
  {/snippet}

  <h2>Instalación</h2>
  <pre><code>npm install -g tumba</code></pre>
  <p>O úsalo una vez sin instalarlo:</p>
  <pre><code>npx tumba -e archivo.png</code></pre>
</Project>
