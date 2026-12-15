import { afterEach, describe, expect, it, vi } from "vitest";
import { loadSession, saveSession } from "./session";

const player = { id: "player", name: "Lili", token: "private-token" };

afterEach(() => vi.unstubAllGlobals());

describe("session du joueur", () => {
  it("retrouve le joueur et son jeton après sauvegarde", () => {
    const values = new Map<string, string>();
    vi.stubGlobal("sessionStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
    expect(saveSession(player)).toBe(true);
    expect(loadSession()).toEqual({ player, warning: null });
  });

  it("signale lorsque le stockage est indisponible", () => {
    vi.stubGlobal("sessionStorage", {
      getItem: () => { throw new Error("unavailable"); },
      setItem: () => { throw new Error("unavailable"); },
    });
    expect(saveSession(player)).toBe(false);
    expect(loadSession()).toMatchObject({ player: null, warning: expect.any(String) });
  });

  it("écarte et signale une session endommagée", () => {
    const removeItem = vi.fn();
    vi.stubGlobal("sessionStorage", { getItem: () => "{", removeItem });
    expect(loadSession()).toMatchObject({ player: null, warning: expect.any(String) });
    expect(removeItem).toHaveBeenCalledOnce();
  });
});
