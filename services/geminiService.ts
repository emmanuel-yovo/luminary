import { GoogleGenAI } from "@google/genai";
import { Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEventDescription = async (
  title: string,
  category: Category,
  keywords: string
): Promise<string> => {
  try {
    const prompt = `
      Rédige une description attrayante et professionnelle pour un événement intitulé "${title}".
      Catégorie : ${category}.
      Mots-clés/Détails : ${keywords}.
      
      La description doit donner envie de s'inscrire, être structurée en 2-3 paragraphes courts, 
      et inclure une phrase d'accroche. Utilise un ton enthousiaste mais professionnel.
      Réponds uniquement avec le texte de la description.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Impossible de générer la description pour le moment.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Une erreur est survenue lors de la génération de la description.";
  }
};

export const generateNewsArticle = async (topic: string): Promise<{ title: string; content: string }> => {
  try {
    const prompt = `
      Écris un court article d'actualité pour un blog événementiel sur le sujet : "${topic}".
      Format JSON attendu :
      {
        "title": "Un titre accrocheur",
        "content": "Le contenu de l'article (environ 150 mots)"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    
    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return { title: "Erreur", content: "Impossible de générer l'article." };
  }
};