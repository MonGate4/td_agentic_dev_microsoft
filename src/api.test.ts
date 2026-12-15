import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, joinGame } from "./api";

const config = { origin: "https://quiz.example", key: "x".repeat(32) };

afterEach(() => vi.unstubAllGlobals());

describe("inscription", () => {
  it("envoie le pseudo et l'avatar en multipart avec la clé de classe", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: "player", token: "private-token", snapshot: {} })),
    );
    vi.stubGlobal("fetch", fetchMock);
    const avatar = new Blob(["image"], { type: "image/png" });

    const result = await joinGame(config, "Lili", avatar);

    const [url, options] = fetchMock.mock.calls[0];
    expect(url.toString()).toBe("https://quiz.example/api/join");
    expect(options.method).toBe("PUT");
    expect(options.headers).toEqual({ "X-API-Key": config.key });
    expect(options.body.get("playerName")).toBe("Lili");
    expect(options.body.get("avatar").type).toBe("image/png");
    expect(result.token).toBe("private-token");
  });

  it("conserve le code d'une erreur renvoyée par l'API", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(
      JSON.stringify({ error: { code: "name_taken", message: "Taken" } }), { status: 409 },
    )));
    await expect(joinGame(config, "Lili", new Blob())).rejects.toMatchObject({
      code: "name_taken", status: 409,
    } satisfies Partial<ApiError>);
  });

  it("refuse une réponse de succès incomplète", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "player" }))));
    await expect(joinGame(config, "Lili", new Blob())).rejects.toThrow();
  });
});
