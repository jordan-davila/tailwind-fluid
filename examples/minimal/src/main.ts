import './styles.css'

const app = document.querySelector('#app')!
app.innerHTML = `
  <main class="mx-auto max-w-fluid-[720] p-fluid-24 space-y-fluid-16">
    <header class="space-y-fluid-12">
      <h1 class="text-fluid-38/58 leading-fluid-44/64">Tailwind Fluid Demo</h1>
      <p class="text-fluid-16/22 opacity-80">
        Scales between breakpoints using clamp(); matches Figma at each screen.
      </p>
    </header>

    <section class="space-y-fluid-8">
      <h2 class="text-fluid-24/32 leading-fluid-28/40">Sizing & Spacing</h2>
      <div class="grid grid-cols-1 tablet:grid-cols-2 gap-fluid-12">
        <div class="rounded-lg bg-neutral-800 p-fluid-16">
          <p class="text-fluid-14/20">Box with fluid padding 16</p>
        </div>
        <div class="rounded-lg bg-neutral-800 p-fluid-24">
          <p class="text-fluid-14/20">Box with fluid padding 24</p>
        </div>
      </div>
    </section>

    <footer class="pt-fluid-24">
      <a href="https://github.com/jordandavila/tailwind-fluid" target="_blank" class="underline">
        GitHub
      </a>
    </footer>
  </main>
`
