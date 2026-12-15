import { ApiError, joinGame } from "../api";
import { avatarChoices, avatarPng, drawAvatar, validateUpload } from "../avatar";
import { getApiConfig } from "../config";
import { saveSession, type PlayerSession } from "../session";

const errorMessages: Record<string, string> = {
  name_taken: "Ce pseudo est déjà pris. Essaie un autre nom !",
  invalid_player: "Vérifie ton pseudo et essaie encore.",
  invalid_avatar: "Cette image ne convient pas. Essaie un PNG ou JPEG fixe.",
  avatar_too_large: "Ton image est trop lourde. Choisis une image de 64 Ko maximum.",
  avatar_dimensions: "Ton image est trop grande. Choisis 256 × 256 pixels maximum.",
  body_too_large: "Ton image est trop lourde. Choisis une image de 64 Ko maximum.",
  unsupported_media_type: "Choisis une image PNG ou JPEG.",
};

export function renderJoin(
  container: HTMLElement,
  warning: string | null,
  onJoined: (player: PlayerSession, warning: string | null) => void,
): void {
  container.innerHTML = `
    <main class="page">
      <div class="join-layout">
        <section class="paper intro" aria-labelledby="intro-title">
          <span class="eyebrow">Un atelier de quiz</span>
          <h1 id="intro-title">L'atelier<br><span>des plis</span></h1>
          <p>Bienvenue ! Ici, les idées se plient en blocs et les bonnes réponses font gagner des points.</p>
          <h2>Prêt à jouer ?</h2>
          <ol class="steps">
            <li><span aria-hidden="true">1</span> Choisis ton nom et ton avatar.</li>
            <li><span aria-hidden="true">2</span> Réponds avant la fin du temps.</li>
            <li><span aria-hidden="true">3</span> Découvre ton classement !</li>
          </ol>
        </section>
        <section class="paper join" aria-labelledby="join-title">
          <h2 id="join-title">Entre dans l'atelier</h2>
          <p>Choisis ton équipe de papier : toi et ton avatar !</p>
          <form novalidate>
            <label for="player-name">Ton pseudo</label>
            <input id="player-name" name="playerName" maxlength="40" autocomplete="nickname" required>
            <fieldset>
              <legend>Ton avatar</legend>
              <div class="avatar-grid"></div>
              <div class="upload-choice">
                <label><input type="radio" name="avatar" value="upload"> Mon image</label>
                <label for="avatar-file">Choisis un PNG ou JPEG fixe (64 Ko et 256 × 256 pixels maximum)</label>
                <input id="avatar-file" type="file" accept="image/png,image/jpeg">
              </div>
            </fieldset>
            <p class="notice" id="join-message" role="status" aria-live="polite"></p>
            <button type="submit">Rejoindre la partie</button>
          </form>
        </section>
      </div>
    </main>
  `;

  const form = container.querySelector<HTMLFormElement>("form")!;
  const nameInput = container.querySelector<HTMLInputElement>("#player-name")!;
  const fileInput = container.querySelector<HTMLInputElement>("#avatar-file")!;
  const gallery = container.querySelector<HTMLDivElement>(".avatar-grid")!;
  const message = container.querySelector<HTMLElement>("#join-message")!;
  const submit = form.querySelector<HTMLButtonElement>("button")!;
  message.textContent = warning ?? "";

  for (const [index, choice] of avatarChoices.entries()) {
    const label = document.createElement("label");
    label.className = "avatar-card";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "avatar";
    radio.value = choice.id;
    radio.checked = index === 0;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    drawAvatar(canvas, choice);
    const text = document.createElement("span");
    text.textContent = choice.label;
    label.append(radio, canvas, text);
    gallery.append(label);
  }

  fileInput.addEventListener("change", () => {
    if (fileInput.files?.length) {
      form.querySelector<HTMLInputElement>('input[name="avatar"][value="upload"]')!.checked = true;
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      message.textContent = "Choisis un pseudo pour entrer dans l'atelier.";
      nameInput.focus();
      return;
    }

    submit.disabled = true;
    message.textContent = "On prépare ton arrivée…";
    try {
      const selected = form.querySelector<HTMLInputElement>('input[name="avatar"]:checked');
      let avatar: Blob;
      if (selected?.value === "upload") {
        const file = fileInput.files?.[0];
        if (!file) throw new Error("Choisis d'abord une image pour ton avatar.");
        await validateUpload(file);
        avatar = file;
      } else {
        const card = selected?.closest("label");
        const canvas = card?.querySelector("canvas");
        if (!canvas) throw new Error("Choisis un avatar pour entrer dans l'atelier.");
        avatar = await avatarPng(canvas);
      }
      const result = await joinGame(getApiConfig(), name, avatar);
      const player = { id: result.id, token: result.token, name };
      const saved = saveSession(player);
      onJoined(player, saved ? null : "Ta session ne peut pas être sauvegardée : ne recharge pas la page.");
    } catch (error) {
      if (error instanceof ApiError) {
        message.textContent = errorMessages[error.code] ?? "Oups, l'inscription n'a pas marché. Essaie encore.";
      } else if (error instanceof TypeError) {
        message.textContent = "Impossible de joindre l'atelier. Vérifie ta connexion et réessaie.";
      } else {
        message.textContent = error instanceof Error ? error.message : "Oups, essaie encore.";
      }
      submit.disabled = false;
    }
  });
}
