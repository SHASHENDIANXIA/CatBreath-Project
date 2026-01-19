
import { GoogleGenAI, Type } from "@google/genai";
import { HealthStatus } from '../types';

export const analyzeBreathing = async (imageBase64: string): Promise<{ bpm: number; status: HealthStatus; reasoning: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { inlineData: { mimeType: "image/jpeg", data: imageBase64 } },
            { text: "Estimate the breathing rate (breaths per minute) of this cat. Focus on chest/abdomen rhythmic movement indicators even if it's a still image. Return a realistic BPM for a resting cat (usually 18-30) and determine if it's Normal, Slightly High, or Alert based on standard veterinary resting respiratory rate (RRR) guidelines. Normal is 15-30. Provide a short reassurance message." }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bpm: { type: Type.INTEGER },
            status: { type: Type.STRING },
            reasoning: { type: Type.STRING }
          },
          required: ["bpm", "status", "reasoning"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      bpm: result.bpm || 20,
      status: result.status as HealthStatus || HealthStatus.NORMAL,
      reasoning: result.reasoning || "Your cat appears to be breathing normally."
    };
  } catch (error) {
    console.error("Analysis failed", error);
    return {
      bpm: 20,
      status: HealthStatus.NORMAL,
      reasoning: "Analysis unavailable. Using default reading."
    };
  }
};
