import { GoogleGenAI, Content, Part } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import { AppResponse } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to convert chat history to Gemini format
const formatHistory = (history: {role: 'user' | 'model', content: string}[]): Content[] => {
  return history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content } as Part]
  }));
};

export const generateWeddingPlan = async (
  history: {role: 'user' | 'model', content: string}[],
  userInput?: string
): Promise<AppResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set REACT_APP_GEMINI_API_KEY.");
  }

  const model = "gemini-2.5-flash";

  const contents = formatHistory(history);
  if (userInput) {
    contents.push({
      role: 'user',
      parts: [{ text: userInput }]
    });
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        // Increase token limit for detailed markdown slides
        maxOutputTokens: 4000, 
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const parsed = JSON.parse(text);
    return parsed as AppResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
