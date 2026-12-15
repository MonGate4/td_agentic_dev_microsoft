import "./style.css";
import { loadSession } from "./session";
import { renderJoin } from "./views/join";
import { renderLobby } from "./views/lobby";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Impossible de trouver le point de départ de l'application.");

const { player, warning } = loadSession();
if (player) {
  renderLobby(app, player, warning);
} else {
  renderJoin(app, warning, (joined, sessionWarning) => renderLobby(app, joined, sessionWarning));
}
