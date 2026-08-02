import { GoogleGenAI } from "@google/genai";

// Swap to "gemini-3-pro-image" for higher fidelity at higher cost/latency.
const MODEL = "gemini-3.1-flash-image";

function buildPrompt(style: string): string {
  return [
    "You are an architectural visualization renderer.",
    "Read the attached 2D floor plan image and generate a single photorealistic",
    `3D interior render of the space in a "${style}" style.`,
    "Respect the room layout, wall positions, and proportions shown in the",
    "floor plan. Use realistic lighting, materials, and furniture appropriate",
    "to each labeled room. Output only the rendered image, no text or diagram",
    "overlays.",
  ].join(" ");
}

export interface GeneratedImage {
  bytes: Buffer;
  mimeType: string;
}

export async function generateRenderImage({
  apiKey,
  floorPlanBytes,
  floorPlanMimeType,
  style,
}: {
  apiKey: string;
  floorPlanBytes: Buffer;
  floorPlanMimeType: string;
  style: string;
}): Promise<GeneratedImage> {
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: MODEL,
    contents: [
      {
        role: "user",
        parts: [
          { text: buildPrompt(style) },
          {
            inlineData: {
              mimeType: floorPlanMimeType,
              data: floorPlanBytes.toString("base64"),
            },
          },
        ],
      },
    ],
  });

  const parts = response.candidates?.[0]?.content?.parts ?? [];
  const imagePart = parts.find((part) => part.inlineData?.data);

  if (!imagePart?.inlineData?.data) {
    const textPart = parts.find((part) => part.text)?.text;
    throw new Error(
      textPart
        ? `Gemini did not return an image: ${textPart}`
        : "Gemini did not return an image.",
    );
  }

  return {
    bytes: Buffer.from(imagePart.inlineData.data, "base64"),
    mimeType: imagePart.inlineData.mimeType ?? "image/png",
  };
}
