
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const moderateAndCategorizePost = async (content: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this anonymous teen mental health post: "${content}". 
      Return strictly as JSON with keys: isSafe (boolean), category (string: Anxiety, Stress, Maladaptive Daydreaming, Fear, Social Pressure, or Hypertension), suggestedTags (array of strings).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            category: { type: Type.STRING },
            suggestedTags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["isSafe", "category", "suggestedTags"]
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.warn("AI Moderation skipped:", error);
    return { isSafe: true, category: "Support", suggestedTags: ["community"] };
  }
};

export const generateEmpatheticResponse = async (postContent: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a short, peer-like supportive comment for: "${postContent}". Max 2 sentences. Be Gen Z friendly. No medical advice.`,
    });
    return response.text || "We're here for you. ❤️";
  } catch (error) {
    return "Sending support your way. You're not alone. ❤️";
  }
};
