<svelte:head>
  <title>Antruc</title>
</svelte:head>

<main>
  <picture>
    <source srcset="/img/logo-dark.svg" media="(prefers-color-scheme: dark)" />
    <img src="/img/logo-light.svg" alt="Antruc" width="360" height="360" />
  </picture>
  <nav>
    <a class="button" href="https://github.com/antruc" target="_blank">GitHub</a>
    <a class="button" href="/cv.pdf" target="_blank">CV</a>
  </nav>
</main>

<style>
  main {
    min-height: 85vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5vh;
  }

  nav {
    display: flex;
    gap: 1rem;
  }

  .button {
    width: 8rem;
  }
</style>
