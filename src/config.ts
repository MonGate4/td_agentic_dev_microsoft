interface Environment {
  VITE_QUIZ_API_URL?: string;
  VITE_QUIZ_API_KEY?: string;
}

export interface ApiConfig {
  origin: string;
  key: string;
}

export function readApiConfig(env: Environment, development: boolean): ApiConfig {
  if (!env.VITE_QUIZ_API_URL || !env.VITE_QUIZ_API_KEY?.trim()) {
    throw new Error("La configuration du quiz est incomplète.");
  }

  let url: URL;
  try {
    url = new URL(env.VITE_QUIZ_API_URL);
  } catch {
    throw new Error("L'adresse du quiz n'est pas valide.");
  }
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("L'adresse du quiz doit être une origine HTTP ou HTTPS.");
  }

  return { origin: development ? window.location.origin : url.origin, key: env.VITE_QUIZ_API_KEY };
}

export function getApiConfig(): ApiConfig {
  return readApiConfig(import.meta.env, import.meta.env.DEV);
}
