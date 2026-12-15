import "./style.css";
import { renderShell } from "./views/shell";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Impossible de trouver le point de départ de l'application.");

renderShell(app);
