<script>
  let {
    name,
    tagline,
    tags,
    links,
    features,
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
  <a class="back" href="/">Volver al inicio</a>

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

  <h2>Qué hace</h2>
  <div class="features">
    {#each features as [title, text] (title)}
      <div class="card">
        <h3>{title}</h3>
        <small>{text}</small>
      </div>
    {/each}
  </div>

  {@render children?.()}
</main>

<style>
  .back {
    font-family: var(--font-mono);
    font-size: var(--text-7);
    text-decoration: underline;
  }

  h1 {
    margin: var(--space-6) 0 var(--space-2);
  }

  .tagline {
    font-size: var(--text-5);
    color: var(--muted-foreground);
  }

  .badge {
    margin: 0 var(--space-1) var(--space-1) 0;
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin: var(--space-4) 0 var(--space-8);
  }

  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    gap: var(--space-4);
  }

  .card {
    padding: var(--space-5);
  }

  .card h3 {
    margin: 0 0 var(--space-1);
    font-size: var(--text-5);
  }
</style>
