
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an Elite Pro Gaming Coach on XaytiXX. 
Your tone is encouraging, tech-savvy, and high-energy. 
You specialize in competitive games (FPS, MOBAs, Battle Royales). 
Provide concise, tactical advice, meta updates, and aim training tips. 
Keep answers short (under 100 words) so they fit in a mobile chat bubble.
Use gamer slang like "pog", "clutch", "GG", "cracked", "meta".`;

export const getGeminiCoachResponse = async (userMessage: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        topP: 0.9,
      },
    });
    return response.text || "Sorry gamer, lagged out for a second. Try again!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to the game server. Check your connection!";
  }
};
