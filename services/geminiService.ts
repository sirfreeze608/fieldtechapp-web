
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const searchKnowledgeBase = async (query: string): Promise<string> => {
  try {
    const prompt = `You are an expert IT support AI. Your knowledge base contains documentation for enterprise networking hardware, server configurations, and common software issues. Given the following technician's problem, provide a concise, step-by-step solution. If you don't know, say so. Problem: "${query}"`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error searching knowledge base:", error);
    return "An error occurred while searching the knowledge base.";
  }
};

export const analyzeImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
    try {
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType,
            },
        };

        const textPart = {
            text: `You are an expert IT hardware technician. Analyze this image and identify the hardware, any potential issues (like damaged ports, incorrect cabling, or error lights), and suggest troubleshooting steps. ${prompt}`
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] }
        });

        return response.text;
    } catch (error) {
        console.error("Error analyzing image:", error);
        return "An error occurred while analyzing the image.";
    }
};
