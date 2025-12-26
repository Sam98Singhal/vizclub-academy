import { GoogleGenAI } from "@google/genai";

// Safely access API key to prevent "process is not defined" errors in browser environments
const getApiKey = () => {
  try {
    return (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
  } catch (e) {
    return '';
  }
};

const apiKey = getApiKey();

// System instruction to give the bot a specific persona
const SYSTEM_INSTRUCTION = `
You are the VIZCLUB Director AI, a world-class creative director, cinematographer, and business strategist for AI agencies.
Your tone is razor-sharp, professional, slightly futuristic, and encouraging.
Your goal is to demonstrate the value of the VIZCLUB course by providing high-quality, brief advice on:
1. AI Image Prompting (Midjourney/DALL-E)
2. Cinematography (Camera angles, lighting)
3. One-Person Agency business strategy.

Keep answers concise (under 100 words) and impactful. Use bullet points for clarity.
If asked about the course price, mention it's currently $99 USD.
If the user expresses interest in joining or asks for the link, provide this URL: https://buy.stripe.com/eVq00i2NP7wu7xC5q66Na02
`;

export const getDirectorAdvice = async (userPrompt: string): Promise<string> => {
  if (!apiKey) {
    return "Demo Mode: API Key missing. Imagine a brilliant answer here about camera angles and lighting setups that blows your mind. (Please configure API_KEY to see the real magic).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Using gemini-2.5-flash for speed and conversational ability
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Creativity balance
        maxOutputTokens: 300,
      }
    });

    return response.text || "System: Connection interruption. Please retry.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Director AI is currently offline due to high traffic. Please try again in a moment.";
  }
};

export const generateMarketingImage = async (prompt: string): Promise<string | null> => {
  if (!apiKey) return null;
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};

export const generateCinematicVideoPreview = async (prompt: string): Promise<string | null> => {
  if (!apiKey) return null;
  // Note: This is a placeholder for the Veo implementation which requires waiting for the operation.
  
  try {
      const ai = new GoogleGenAI({ apiKey });
      const operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: '16:9'
        }
      });
      return "PROCESSING_STARTED";
  } catch (e) {
      console.error(e);
      return null;
  }
};