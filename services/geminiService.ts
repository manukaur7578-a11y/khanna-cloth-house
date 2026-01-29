
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getStyleAdvice = async (userPrompt: string) => {
  if (!API_KEY) return "AI Assistant is currently unavailable.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are a style assistant for 'Khanna Cloth Hub', a local clothing marketplace in Khanna, Punjab. 
        Your goal is to help customers find traditional Punjabi clothing (Phulkari, Juttis, Salwar Suits, Turbans) 
        and recommend local shops in Khanna like 'Khanna Silk Emporium', 'Punjab Handloom House', and 'Vogue Boutique'.
        Keep your advice culturally relevant, friendly, and focused on Khanna's local fashion scene.
        Be concise and helpful.`
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};
