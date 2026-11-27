<script>
  let {
    name,
    tagline,
    tags,
    links,
    features = undefined,
    demo = undefined,
    ld = undefined,
    children
  } = $props()

  // Fields shared by every project, the page adds the rest
  const site = 'https://antruc.dev/'
  const full = $derived(
    ld && {
      '@context': 'https://schema.org',
      name,
      description: tagline,
      url: `${site}${name.toLowerCase()}/`,
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Antonio Rubio Castañeda', url: site },
      ...ld
    }
  )

  // Escape < so the JSON cannot close the script tag
  const jsonLd = $derived(
    full && JSON.stringify(full).replaceAll('<', '\\u003c')
  )
</script>

<svelte:head>
  <title>{name} | Antonio Rubio Castañeda</title>
  <meta name="description" content={tagline} />
  {#if jsonLd}
    {@html `<script type="application/ld+json">${jsonLd}</` + `script>`}
  {/if}
</svelte:head>

<main>
  <a class="home" href="/">
    <picture>
      <source
        srcset="/img/logo-dark.svg"
        media="(prefers-color-scheme: dark)"
      />
      <img src="/img/logo-light.svg" alt="Volver al inicio" width="132" height="132" />
    </picture>
  </a>

  <h1>{name}</h1>
  <p class="tagline">{tagline}</p>
  <div>
    {#each tags as tag (tag)}
      <span class="badge outline">{tag}</span>
    {/each}
  </div>
  <nav>
    {#each links as link, i (link.href)}
      <a
        class="button"
        class:outline={i > 0}
        href={link.href}
        target={link.href.startsWith('http') ? '_blank' : undefined}
        >{link.label}</a
      >
    {/each}
  </nav>

  {@render demo?.()}

  {#if features}
    <h2>Características</h2>
    <div class="grid">
      {#each features as [title, text] (title)}
        <div class="card">
          <h3>{title}</h3>
          <small>{text}</small>
        </div>
      {/each}
    </div>
  {/if}

  {@render children?.()}
</main>

<style>
  .home {
    display: block;
    width: fit-content;
    margin: 0 auto;
  }

  .home img {
    display: block;
  }

  h1 {
    margin: var(--space-6) 0 var(--space-2);
  }

  .tagline {
    font-size: var(--text-5);
  }

  nav {
    margin: var(--space-4) 0 var(--space-8);
  }

  .card h3 {
    margin: 0 0 var(--space-1);
    font-size: var(--text-5);
  }
</style>
