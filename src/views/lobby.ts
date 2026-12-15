import type { PlayerSession } from "../session";

export function renderLobby(container: HTMLElement, player: PlayerSession, warning: string | null): void {
  container.innerHTML = `
    <main class="page">
      <section class="paper" aria-labelledby="lobby-title">
        <span class="eyebrow">Te voilà dans l'atelier !</span>
        <h1 id="lobby-title">Bravo, <span id="player-name"></span> !</h1>
        <p>Ton premier pli est prêt. La partie se prépare.</p>
        <p class="notice" role="status" id="session-warning"></p>
        <div class="blocks" aria-hidden="true"><span></span><span></span><span></span></div>
      </section>
    </main>
  `;
  container.querySelector<HTMLElement>("#player-name")!.textContent = player.name;
  container.querySelector<HTMLElement>("#session-warning")!.textContent = warning ?? "";
}
