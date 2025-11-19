import { GoogleGenAI, Modality } from "@google/genai";

// Ensure API Key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

/**
 * Remixes an image using the gemini-2.5-flash-image model (Nano Banana).
 * 
 * @param base64Image The base64 string of the image (including or excluding prefix, function handles clean up).
 * @param prompt The text prompt describing the modification.
 * @returns The base64 string of the resulting image.
 */
export const remixImageWithGemini = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    // 1. Clean Base64 string (remove data:image/png;base64, prefix if present)
    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");
    const mimeType = base64Image.match(/^data:(image\/\w+);base64,/)?.[1] || 'image/jpeg';

    // 2. Prepare Content Parts
    // Model requires the image part and the text part for editing/remixing.
    const parts = [
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType,
        },
      },
      {
        text: prompt,
      },
    ];

    // 3. Call the Model
    // Using 'gemini-2.5-flash-image' (Nano Banana)
    // Important: For editing, only responseModalities is supported in config.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // 4. Extract Result
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const resultPart = candidates[0].content.parts.find(p => p.inlineData);
    
    if (resultPart && resultPart.inlineData) {
      return `data:image/png;base64,${resultPart.inlineData.data}`;
    } else {
      throw new Error("Model response did not contain image data.");
    }

  } catch (error) {
    console.error("Gemini Remix Error:", error);
    throw error;
  }
};
