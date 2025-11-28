import { GoogleGenAI } from "@google/genai";

/**
 * Generates a "Bad Motivational" quote based on selected emotions.
 */
export const generateBadQuote = async (emotions: string[]): Promise<string> => {
  // Initialize Gemini API Client inside function to ensure key freshness
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `
      I am feeling: ${emotions.join(", ")}.
      Write a very short, cynical, funny, "bad motivational" quote for me. 
      It should sound uplifting at the very start but immediately twist into something slightly demotivating, absurdly realistic, or nihilistic. 
      Similar vibe to: "Smile! It confuses people." or "Give up, it's easier."
      CRITICAL: Keep it UNDER 15 WORDS so it fits in an image. Do not use emojis.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 1.2, // High creativity
        topP: 0.95,
      }
    });

    return response.text?.trim() || "Everything is fine. Probably.";
  } catch (error) {
    console.error("Error generating quote:", error);
    return "Error: Life buffer overflow.";
  }
};

/**
 * Generates a surreal 3D scene with the quote integrated into the image.
 */
export const generateSurrealImage = async (emotions: string[], quote: string): Promise<string | null> => {
  // Initialize Gemini API Client inside function to ensure key freshness
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `
      Create a mind-blowing, chaotic, and visually stunning 3D masterpiece scene representing the emotion: "${emotions.join(", ")}".

      CENTRAL SUBJECT:
      Do NOT just make a puppy. Create a cute, weird, abstract, non-realistic character (like a fuzzy blob, a multi-eyed geometric creature, a melting toy, or a strange hybrid animal) that looks overwhelmed, manic, or dead inside.

      THE SCENE:
      Explosive chaos. Many things happening at once. Floating objects, melting reality, defying gravity, odd proportions.
      Vibrant, surreal, and busy.

      TEXT INTEGRATION:
      The phrase "${quote}" MUST be integrated into the scene as big, bold, 3D typography. 
      The text should interact with the world: maybe the character is holding it, being crushed by it, eating it, or the text is made of slime/balloons/neon lights surrounding them.

      STYLE:
      Pop Surrealism, Vinyl Toy Aesthetic, Claymation, Octane Render, 4K, Cinematic Lighting, Plastic/Fuzzy Textures.
      Colors should be punchy and weird (Acid Green, Hot Pink, Electric Blue).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        // Nano banana models don't support responseMimeType or responseSchema
      }
    });

    // Extract image from response parts
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};