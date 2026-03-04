import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.GEMINI_API_KEY!;

if (!API_KEY && process.env.NODE_ENV !== 'test') {
  console.warn('GEMINI_API_KEY is not set');
}

const genAI = new GoogleGenerativeAI(API_KEY || 'placeholder');

export function getGeminiModel(modelName: string = 'gemini-1.5-flash') {
  return genAI.getGenerativeModel({ model: modelName });
}

export async function generateContent(prompt: string, modelName?: string): Promise<string> {
  const model = getGeminiModel(modelName);
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

export default genAI;
