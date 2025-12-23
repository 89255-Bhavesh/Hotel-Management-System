
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the required API_KEY from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (stats: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a hotel business analyst, analyze these occupancy and revenue stats: ${JSON.stringify(stats)}. Provide a 3-sentence summary of performance and one actionable advice for increasing revenue.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "Unable to generate insights at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI Insights currently unavailable.";
  }
};

export const getConciergeResponse = async (query: string, guestContext: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the GrandHorizon AI Concierge. A guest asks: "${query}". Context: Guest is staying in ${guestContext.roomType} until ${guestContext.checkOut}. Be polite, helpful, and provide specific suggestions.`,
    });
    return response.text || "How can I assist you further with your stay?";
  } catch (error) {
    return "I'm having trouble connecting to my knowledge base. Please contact the front desk.";
  }
};
