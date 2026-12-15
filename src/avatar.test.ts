import { describe, expect, it } from "vitest";
import { validateUpload } from "./avatar";

describe("image personnalisée", () => {
  it("refuse les formats autres que PNG et JPEG", async () => {
    await expect(validateUpload(new File(["data"], "image.gif", { type: "image/gif" })))
      .rejects.toThrow("PNG ou JPEG");
  });

  it("refuse les images vides ou de plus de 64 Ko", async () => {
    const empty = new File([], "image.png", { type: "image/png" });
    const large = new File([new Uint8Array(65537)], "image.png", { type: "image/png" });
    await expect(validateUpload(empty)).rejects.toThrow("64 Ko");
    await expect(validateUpload(large)).rejects.toThrow("64 Ko");
  });
});
