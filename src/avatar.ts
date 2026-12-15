export const avatarChoices = [
  { id: "fox", label: "Renard des blocs", color: "#e99b7a", ears: "#914028" },
  { id: "cat", label: "Chat des plis", color: "#84c9bc", ears: "#316a61" },
  { id: "owl", label: "Hibou curieux", color: "#f5c45c", ears: "#89630d" },
] as const;

export type AvatarChoice = (typeof avatarChoices)[number];

export function drawAvatar(canvas: HTMLCanvasElement, choice: AvatarChoice): void {
  canvas.width = 96;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Le dessin de l'avatar est indisponible.");

  context.fillStyle = "#fffdf4";
  context.fillRect(0, 0, 96, 96);
  context.fillStyle = choice.ears;
  context.fillRect(16, 12, 24, 28);
  context.fillRect(56, 12, 24, 28);
  context.fillStyle = choice.color;
  context.fillRect(16, 28, 64, 48);
  context.fillRect(24, 20, 48, 64);
  if (choice.id === "fox") {
    context.fillStyle = "#fffdf4";
    context.fillRect(24, 56, 48, 16);
  } else if (choice.id === "owl") {
    context.fillStyle = "#fffdf4";
    context.fillRect(24, 36, 16, 20);
    context.fillRect(56, 36, 16, 20);
  }
  context.fillStyle = "#1a2843";
  context.fillRect(28, 44, 8, 8);
  context.fillRect(60, 44, 8, 8);
  context.fillRect(44, 60, 8, 8);
  context.fillRect(36, 68, 24, 4);
  if (choice.id === "cat") {
    context.fillRect(12, 60, 16, 4);
    context.fillRect(68, 60, 16, 4);
  }
}

export function avatarPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== "image/png" || blob.size === 0 || blob.size > 65536) {
        reject(new Error("Cet avatar n'a pas pu être préparé. Essaie-en un autre."));
      } else {
        resolve(blob);
      }
    }, "image/png");
  });
}

export async function validateUpload(file: File): Promise<void> {
  if (!["image/png", "image/jpeg"].includes(file.type)) {
    throw new Error("Choisis une image PNG ou JPEG.");
  }
  if (file.size === 0 || file.size > 65536) {
    throw new Error("Ton image doit peser au maximum 64 Ko et ne pas être vide.");
  }

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Cette image ne peut pas être ouverte. Essaie-en une autre."));
      image.src = url;
    });
    if (image.naturalWidth > 256 || image.naturalHeight > 256) {
      throw new Error("Ton image doit mesurer au maximum 256 × 256 pixels.");
    }
  } finally {
    URL.revokeObjectURL(url);
  }
}
