import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_KEY;

export const ai = new GoogleGenAI({ apiKey });
