export interface PlayerSession {
  id: string;
  name: string;
  token: string;
}

const storageKey = "atelier-des-plis:player";

export function loadSession(): { player: PlayerSession | null; warning: string | null } {
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return { player: null, warning: null };

    let value: unknown;
    try {
      value = JSON.parse(raw);
    } catch {
      sessionStorage.removeItem(storageKey);
      return { player: null, warning: "Ta session n'a pas pu être relue. Tu peux rejoindre à nouveau." };
    }
    if (
      typeof value === "object" && value !== null &&
      "id" in value && typeof value.id === "string" && value.id.length > 0 &&
      "name" in value && typeof value.name === "string" && value.name.length > 0 &&
      "token" in value && typeof value.token === "string" && value.token.length > 0
    ) {
      return { player: { id: value.id, name: value.name, token: value.token }, warning: null };
    }
    sessionStorage.removeItem(storageKey);
    return { player: null, warning: "Ta session n'a pas pu être relue. Tu peux rejoindre à nouveau." };
  } catch {
    return { player: null, warning: "La sauvegarde de session est indisponible dans ce navigateur." };
  }
}

export function saveSession(player: PlayerSession): boolean {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(player));
    return true;
  } catch {
    return false;
  }
}
