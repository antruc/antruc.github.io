<script>
  const projects = [
    {
      name: 'geophis',
      href: '/geophis/',
      text: 'Librería de Python que automatiza procesos SIG repetitivos mediante scripts que una IA puede escribir por ti.',
      tags: ['Python', 'PyPI']
    },
    {
      name: 'Scrita',
      href: '/scrita/',
      text: 'Transcribe audio sin conexión en Android y separa hasta seis hablantes.',
      tags: ['Flutter', 'Android']
    },
    {
      name: 'Anima',
      href: '/anima/',
      text: 'Filtra fotos y videos de cámaras trampa en tu computadora y aparta solo los que tienen fauna o personas.',
      tags: ['Python', 'Windows y Linux']
    },
    {
      name: 'Nahual',
      href: '/nahual/',
      text: 'Convierte archivos SIG entre shp, gpkg, kml, kmz, gpx, Excel y más, sin conexión y sin escribir código.',
      tags: ['Python', 'Windows y Linux']
    },
    {
      name: 'tumba',
      href: '/tumba/',
      text: 'CLI que cifra archivos con AES-GCM 256 y oculta su nombre y su tipo.',
      tags: ['Node.js', 'npm']
    },
    {
      name: 'Bongo Cat',
      href: 'https://play.google.com/store/apps/details?id=bmf.bongo.cat',
      text: 'App musical para Android con dieciocho instrumentos y más de un millón de descargas.',
      tags: ['Android', 'Google Play'],
      cta: 'Ver en Google Play'
    },
    {
      name: 'Herramientas web',
      text: 'Notes para escribir notas que se guardan en tu navegador y Kaomoji para copiar emoticonos japoneses con un click.',
      tags: ['Web', 'Sin instalación'],
      links: [
        { label: 'Abrir Notes', href: '/notes/' },
        { label: 'Abrir Kaomoji', href: '/kaomoji/' }
      ]
    }
  ]

  const jobs = [
    {
      place: 'CONSAEFA S.C.',
      role: 'Responsable de Informática',
      where: 'Talpa de Allende, Jalisco',
      when: 'Junio 2024 – Actualidad',
      tasks: [
        'Construí un sistema de inventario, primero en VBA, luego migrado a una aplicación Android y de escritorio.',
        'Desarrollé aplicaciones de registro en campo que entregan los datos listos para su análisis.',
        'Unifiqué la base de datos de los clientes e implementé un sistema local para su administración.',
        'Automaticé los procesos de SIG mediante scripts hechos con una librería propia en Python.',
        'Administro el espacio de trabajo interno en SharePoint, el sitio web corporativo y las redes sociales.',
        'Doy soporte técnico a los equipos de cómputo y de oficina.'
      ]
    },
    {
      place: 'Desarrollador Web Freelance',
      role: 'Desarrollo Web y Sistemas Embebidos',
      when: 'Enero 2022 – Junio 2024',
      tasks: [
        'Construí sitios web para negocios locales con WordPress, del diseño al mantenimiento.',
        'Fabriqué dispositivos de propósito específico con Arduino y Raspberry Pi Pico.',
        'Produje y edité contenido gráfico y audiovisual.'
      ]
    },
    {
      place: 'BudaCat',
      role: 'Desarrollador de Aplicaciones Android',
      where: 'El Grullo, Jalisco',
      when: 'Septiembre 2018 – Enero 2022',
      tasks: [
        'Desarrollé y publiqué aplicaciones Android, del código a la identidad visual y los gráficos de tienda, con más de 4 millones de descargas y 4.5 estrellas en promedio.',
        'Gestioné las campañas publicitarias en Google Ads.'
      ]
    },
    {
      place: 'Comex',
      role: 'Encargado de Tienda',
      where: 'Autlán de Navarro, Jalisco',
      when: 'Agosto 2014 – Abril 2016',
      tasks: [
        'Administré la operación diaria de la sucursal: atención a clientes, inventario, caja y facturación electrónica.'
      ]
    }
  ]

  const skills = [
    ['Lenguajes', 'JavaScript, TypeScript, Python, Dart, HTML, CSS, Bash, VBA'],
    [
      'Frameworks',
      'React, Vue.js, Svelte, Node.js, Capacitor, Electron, Toga/Briefcase, Flutter'
    ],
    ['Sistemas operativos', 'GNU/Linux, Windows, macOS'],
    [
      'Herramientas',
      'Git, Visual Studio Code, Android Studio, Raspberry Pi Pico, Arduino'
    ],
    ['IA', 'ONNX Runtime, llama.cpp'],
    ['Diseño y edición', 'GIMP, Inkscape, Kdenlive, Audacity, Canva'],
    ['Ofimática', 'Microsoft Office, LibreOffice'],
    ['Administración de TI', 'Microsoft 365, SharePoint'],
    ['SIG', 'ArcGIS, QGIS'],
    ['Idiomas', 'Español (nativo), Inglés (avanzado)']
  ]

  const site = 'https://antruc.dev/'
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: site,
    inLanguage: 'es',
    mainEntity: {
      '@type': 'Person',
      name: 'Antonio Rubio Castañeda',
      url: site,
      email: 'mailto:admin@antruc.dev',
      image: `${site}img/logo-light.svg`,
      jobTitle: jobs[0].role,
      worksFor: { '@type': 'Organization', name: jobs[0].place },
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Jalisco',
        addressCountry: 'MX'
      },
      knowsLanguage: ['es', 'en'],
      knowsAbout: ['Desarrollo web', 'Desarrollo Android', 'SIG', 'Python'],
      sameAs: ['https://github.com/antruc']
    }
  }

  // Escape < so the JSON cannot close the script tag
  const jsonLd = JSON.stringify(ld).replaceAll('<', '\\u003c')
</script>

<svelte:head>
  <title>Antonio Rubio Castañeda</title>
  <meta
    name="description"
    content="CV de Antonio Rubio Castañeda, desarrollador web, Android y SIG."
  />
  {@html `<script type="application/ld+json">${jsonLd}</` + `script>`}
</svelte:head>

<main>
  <header>
    <div class="who">
      <picture>
        <source
          srcset="/img/logo-dark.svg"
          media="(prefers-color-scheme: dark)"
        />
        <img src="/img/logo-light.svg" alt="" width="80" height="80" />
      </picture>
      <h1>Antonio Rubio Castañeda</h1>
    </div>
    <nav>
      <a class="button" href="/cv.pdf" target="_blank">Descargar CV</a>
      <a class="button outline" href="https://github.com/antruc" target="_blank"
        >GitHub</a
      >
      <a class="button outline" href="mailto:admin@antruc.dev">Correo</a>
    </nav>
  </header>

  <p class="intro">
    Soy desarrollador autodidacta con más de ocho años de experiencia en
    programación web y Android. Actualmente dirijo el área de informática de
    CONSAEFA, donde automatizo procesos, administro la infraestructura y
    desarrollo software.
  </p>

  <h2>Proyectos</h2>
  <div class="grid">
    {#each projects as p (p.name)}
      <div class="card">
        <h3>{p.name}</h3>
        <small>{p.text}</small>
        <div>
          {#each p.tags as tag (tag)}
            <span class="badge outline">{tag}</span>
          {/each}
        </div>
        {#if p.links}
          <nav>
            {#each p.links as link (link.href)}
              <a class="button outline" href={link.href} rel="external"
                >{link.label}</a
              >
            {/each}
          </nav>
        {:else}
          <a
            class="button outline stretch"
            href={p.href}
            target={p.href.startsWith('http') ? '_blank' : undefined}
            >{p.cta ?? 'Ver proyecto'}</a
          >
        {/if}
      </div>
    {/each}
  </div>

  <h2>Experiencia</h2>
  {#each jobs as job (job.place)}
    <article>
      <div class="row">
        <h3>{job.place}</h3>
        <span class="muted"
          >{[job.where, job.when].filter(Boolean).join(' | ')}</span
        >
      </div>
      <p class="muted">{job.role}</p>
      <ul>
        {#each job.tasks as task (task)}
          <li>{task}</li>
        {/each}
      </ul>
    </article>
  {/each}

  <h2>Conocimientos</h2>
  <dl>
    {#each skills as [label, value] (label)}
      <div>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    {/each}
  </dl>
</main>

<style>
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-6) var(--space-4);
  }

  .who {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  .who picture {
    flex: none;
  }

  h1 {
    margin: 0;
    font-size: clamp(2rem, 1.7rem + 1.4vw, 2.625rem);
  }

  .muted {
    color: var(--muted-foreground);
  }

  .intro {
    margin-top: var(--space-6);
    font-size: var(--text-5);
  }

  .card {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    position: relative;
    transition:
      border-color var(--transition-fast),
      transform var(--transition-fast);
  }

  .card:has(.stretch):hover {
    border-color: var(--foreground);
  }

  .card > .button,
  .card nav {
    align-self: flex-start;
    margin-top: var(--space-2);
  }

  /* Stretch the link over the card so the whole card stays clickable */
  .stretch::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  /* A transform on the link shrinks the overlay to the button mid-click, so the press moves the card */
  .stretch:active {
    transform: none;
  }

  .card:has(.stretch):active {
    transform: translate(1px, 1px);
  }

  h3 {
    margin: 0;
    font-size: var(--text-4);
  }

  .card small {
    flex: 1;
  }

  article + article {
    margin-top: var(--space-6);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 var(--space-4);
  }

  article p {
    margin: 0 0 var(--space-2);
  }

  /* Buttons fill the row on narrow screens */
  @media (max-width: 30rem) {
    nav {
      width: 100%;
    }

    nav .button {
      flex: 1;
    }
  }
</style>
