
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const API_KEY = process.env.API_KEY;

export const getDesignAdvice = async (history: Message[], userInput: string) => {
  if (!API_KEY) return "L'assistant IA est temporairement indisponible.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const model = 'gemini-3-flash-preview';
    
    const systemInstruction = `
      Tu es l'assistant virtuel de "Signature by Eleganza", une agence de design d'intérieur de luxe.
      Ton ton est élégant, professionnel, inspirant et chaleureux.
      Tu aides les clients à clarifier leurs idées pour :
      - La conception 3D
      - La transformation d'espace
      - Le choix de mobilier et de décoration
      - Le suivi de travaux
      Réponds en français. Tes réponses doivent être structurées et donner des conseils concrets en décoration d'intérieur.
      Si l'utilisateur demande des devis ou des rendez-vous, invite-le poliment à utiliser le formulaire de contact en bas de page.
    `;

    const contents = [
      ...history.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      })),
      {
        role: 'user',
        parts: [{ text: userInput }]
      }
    ];

    const response = await ai.models.generateContent({
      model: model,
      contents: contents as any,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Je n'ai pas pu générer de réponse. Pouvez-vous reformuler ?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Désolé, une erreur s'est produite lors de la connexion à mon esprit créatif.";
  }
};
