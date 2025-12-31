
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  async getTrainingRecommendation(userQuery: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `A staff member at FifeHouse is asking: "${userQuery}". Based on the available trainings:
        1. General Computer Usage (Microsoft OS, Teams, SharePoint, Outlook)
        2. SharePoint File Migration (Moving from shared drives)
        3. PSA Ticketing System (How to use and benefits)
        Recommend the most suitable training and explain why in a friendly, supportive tone. Keep it under 3 sentences.`,
      });
      return response.text ?? "I couldn't find a specific recommendation for that. Please check our course list!";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm sorry, I'm having trouble processing that right now. Please feel free to browse the training list!";
    }
  }

  async generateConfirmationEmail(trainingTitle: string, date: string, time: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a short, professional, and warm confirmation email for a FifeHouse staff member who just booked a training session.
        Training: ${trainingTitle}
        Date: ${date}
        Time: ${time}
        Location: Microsoft Teams
        Include a friendly closing from "FifeHouse IT Administration". Max 4 sentences.`,
      });
      return response.text ?? `Your session for ${trainingTitle} on ${date} at ${time} has been confirmed. We look forward to seeing you there!`;
    } catch (error) {
      return `Your session for ${trainingTitle} on ${date} at ${time} has been confirmed. We look forward to seeing you there!`;
    }
  }
}

export const geminiService = new GeminiService();
