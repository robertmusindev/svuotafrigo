
import { GoogleGenAI, Type } from "@google/genai";
import { RecipeResponse, UserPreferences } from "../types";

// Note: In a real production app, API calls should go through a backend to protect the API Key.
// For this demo, we use the client-side SDK as requested.
// CAUTION: The API Key is hardcoded here for testing purposes. In production, use process.env.API_KEY.
const apiKey = process.env.API_KEY || 'AIzaSyCN6ErKOb5elZtBRntngAOKnGMKOkVp8dg'; 

const ai = new GoogleGenAI({ apiKey });

export const generateRecipesAI = async (
  ingredients: string[], 
  prefs: UserPreferences
): Promise<RecipeResponse> => {
  
  if (!apiKey) {
    throw new Error("API Key mancante. Configura process.env.API_KEY.");
  }

  const dietaryString = Object.entries(prefs.dietary)
    .filter(([_, enabled]) => enabled)
    .map(([key]) => key)
    .join(", ");

  const difficultyPrompt = prefs.difficulty !== 'any' ? `Difficoltà preferita: ${prefs.difficulty}.` : '';

  const prompt = `
    Sei uno chef stellato e un nutrizionista pratico.
    Il tuo obiettivo è creare ricette deliziose partendo dagli ingredienti dell'utente.
    
    Ingredienti disponibili: ${ingredients.join(", ")}.
    
    Regole FONDAMENTALI:
    1. Genera esattamente ${prefs.count} ricette diverse tra loro.
    2. Usa PRINCIPALMENTE gli ingredienti disponibili.
    3. Puoi suggerire al massimo 3 ingredienti extra (comuni) se necessario. **NON elencare ingredienti base come acqua, sale, pepe, olio o ghiaccio tra i mancanti.**
    4. Tempo massimo preferito: ${prefs.timeMax} minuti.
    5. ${difficultyPrompt}
    6. Restrizioni dietetiche: ${dietaryString || "Nessuna particolare"}.
    7. Lingua: Italiano.
    8. **NUMERO PERSONE: ${prefs.servings}**.

    IMPORTANTE - DETTAGLI E QUANTITÀ:
    9. **STIMA LE QUANTITÀ**: L'utente non fornisce pesi, quindi DEVI IPOTIZZARE tu delle dosi verosimili per ESATTAMENTE ${prefs.servings} PERSONE.
       - Non scrivere solo "Pasta", scrivi "200g Spaghetti" (o quanto serve per ${prefs.servings} persone).
       - Non scrivere solo "Pomodori", scrivi "300g Pomodori freschi" o "4 Pomodori".
       - Specifica sempre grammi, cucchiai o numero di pezzi nella lista ingredienti.
       - Ricalcola tutte le dosi matematicamente in base al numero di persone richiesto (${prefs.servings}).
    
    10. **DESCRIZIONE**: Fornisci una breve descrizione accattivante (max 2 frasi) che descriva il piatto, il suo sapore o la sua presentazione.

    11. **PASSAGGI (STEPS) ESTREMAMENTE DETTAGLIATI**: 
       - **NON limitare il numero di passaggi**. Genera tutti gli step necessari per una chiarezza assoluta (anche 8-12 passaggi se serve).
       - Suddividi le azioni complesse in piccoli step sequenziali.
       - Ogni step deve contenere una singola azione principale chiara.
       - Sii discorsivo ma diretto (es. "Ora prendi la padella e...", "Quando l'acqua bolle...").
       - Ripeti le quantità critiche nel testo (es. "Aggiungi i 100g di guanciale").
       - Specifica consistenze, colori e odori come segnali di cottura (es. "Rosola per 5 minuti finché diventa color nocciola").
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // @ts-ignore - The SDK types might be slightly behind the JSON schema object structure, but this is valid valid for Gemini 1.5/3
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recipes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  time_minutes: { type: Type.NUMBER },
                  difficulty: { type: Type.STRING, enum: ["Facile", "Media", "Difficile"] },
                  calories_estimate: { type: Type.NUMBER },
                  used_ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                  missing_optional_ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                  steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  tips: { type: Type.ARRAY, items: { type: Type.STRING } },
                  diet_tags: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["title", "description", "time_minutes", "difficulty", "steps"]
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text) as RecipeResponse;
    return data;

  } catch (error) {
    console.error("AI Generation Error:", error);
    // Fallback/Retry logic could go here, but for now we bubble up
    throw new Error("Impossibile generare le ricette al momento. Riprova.");
  }
};
