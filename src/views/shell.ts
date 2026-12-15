export function renderShell(container: HTMLElement): void {
  container.innerHTML = `
    <main class="page">
      <section class="paper" aria-labelledby="title">
        <span class="eyebrow">Un atelier de quiz</span>
        <h1 id="title">L'atelier<br><span>des plis</span></h1>
        <p>Le terrain de jeu se prépare.</p>
        <div class="blocks" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
      </section>
    </main>
  `;
}
