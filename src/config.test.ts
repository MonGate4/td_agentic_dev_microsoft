import { describe, expect, it, vi } from "vitest";
import { readApiConfig } from "./config";

const key = "x".repeat(32);

describe("configuration de l'API", () => {
  it("utilise l'origine de l'API en production", () => {
    expect(readApiConfig({ VITE_QUIZ_API_URL: "https://quiz.example/", VITE_QUIZ_API_KEY: key }, false))
      .toEqual({ origin: "https://quiz.example", key });
  });

  it("refuse une configuration incomplète", () => {
    expect(() => readApiConfig({ VITE_QUIZ_API_URL: "https://quiz.example" }, false)).toThrow();
  });

  it("passe par l'origine locale en développement", () => {
    vi.stubGlobal("window", { location: { origin: "http://localhost:5173" } });
    try {
      expect(readApiConfig({ VITE_QUIZ_API_URL: "https://quiz.example", VITE_QUIZ_API_KEY: key }, true).origin)
        .toBe("http://localhost:5173");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it.each(["not-a-url", "file:///tmp", "https://quiz.example/path", "https://user:pass@quiz.example"])(
    "refuse une origine incorrecte : %s",
    (url) => {
      expect(() => readApiConfig({ VITE_QUIZ_API_URL: url, VITE_QUIZ_API_KEY: key }, false)).toThrow();
    },
  );
});
