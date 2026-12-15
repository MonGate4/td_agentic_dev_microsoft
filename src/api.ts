import type { ApiConfig } from "./config";

export interface JoinResponse {
  id: string;
  token: string;
  snapshot: object;
}

export class ApiError extends Error {
  constructor(public readonly code: string, public readonly status: number) {
    super(code);
  }
}

export async function joinGame(
  config: ApiConfig,
  name: string,
  avatar: Blob,
): Promise<JoinResponse> {
  const body = new FormData();
  body.append("playerName", name);
  body.append("avatar", avatar, avatar.type === "image/jpeg" ? "avatar.jpg" : "avatar.png");

  const response = await fetch(new URL("/api/join", config.origin), {
    method: "PUT",
    headers: { "X-API-Key": config.key },
    body,
  });

  if (!response.ok) {
    let code = "unknown";
    try {
      const data: unknown = await response.json();
      if (
        typeof data === "object" && data !== null && "error" in data &&
        typeof data.error === "object" && data.error !== null && "code" in data.error &&
        typeof data.error.code === "string"
      ) code = data.error.code;
    } catch {
      throw new ApiError(code, response.status);
    }
    throw new ApiError(code, response.status);
  }

  const data: unknown = await response.json();
  if (
    typeof data !== "object" || data === null ||
    !("id" in data) || typeof data.id !== "string" ||
    !("token" in data) || typeof data.token !== "string" ||
    !("snapshot" in data) || typeof data.snapshot !== "object" || data.snapshot === null
  ) {
    throw new Error("Réponse d'inscription invalide.");
  }
  return { id: data.id, token: data.token, snapshot: data.snapshot };
}
