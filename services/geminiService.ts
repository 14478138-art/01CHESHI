import { GoogleGenAI, Chat } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

// Initialize the API client
const initializeGenAI = () => {
  if (!genAI && process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

// Get or create a chat session
export const getChatSession = async (): Promise<Chat> => {
  const ai = initializeGenAI();
  if (!ai) {
    throw new Error("API Key not found or Gemini failed to initialize.");
  }

  if (!chatSession) {
    chatSession = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const session = await getChatSession();
    const response = await session.sendMessage({ message });
    return response.text || "I'm having a bit of trouble thinking right now. Try again?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Connection error. Please check your API key.";
  }
};
