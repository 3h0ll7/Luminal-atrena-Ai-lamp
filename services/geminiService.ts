import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLightingConfig = async (prompt: string): Promise<AIResponse> => {
  try {
    const model = "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
      model,
      contents: `You are the AI core of a smart lamp called Lumina. 
      Analyze the user's request: "${prompt}".
      Determine the best lighting color (hex) and brightness (0-100) to match the mood or object described.
      Provide a short, creative, slightly robotic but friendly confirmation message describing the vibe.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            color: {
              type: Type.STRING,
              description: "The hex color code for the light, e.g., #FF5733",
            },
            brightness: {
              type: Type.INTEGER,
              description: "Brightness level from 0 to 100",
            },
            message: {
              type: Type.STRING,
              description: "A short description of the mood created.",
            },
          },
          required: ["color", "brightness", "message"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AIResponse;
    } else {
        throw new Error("No response text generated");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback response if AI fails
    return {
      color: "#ffffff",
      brightness: 50,
      message: "Communication error. Rebooting fallback systems.",
    };
  }
};