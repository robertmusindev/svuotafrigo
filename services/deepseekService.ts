import { RecipeResponse, UserPreferences } from "../types";

// DeepSeek API Configuration
const DEEPSEEK_API_KEY = 'sk-75d525b58e724c2c9a32be361ed3a281';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

export const generateRecipesAI = async (
  ingredients: string[], 
  prefs: UserPreferences
): Promise<RecipeResponse> => {
  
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

    RISPONDI ESCLUSIVAMENTE con un oggetto JSON valido nel seguente formato (senza markdown, senza backticks):
    {
      "recipes": [
        {
          "title": "Nome Ricetta con Emoji",
          "description": "Breve descrizione accattivante del piatto",
          "time_minutes": 30,
          "difficulty": "Facile" | "Media" | "Difficile",
          "calories_estimate": 450,
          "used_ingredients": ["200g Pasta", "100g Guanciale", "2 Uova"],
          "missing_optional_ingredients": ["50g Pecorino"],
          "steps": ["Passaggio 1 dettagliato", "Passaggio 2 dettagliato"],
          "tips": ["Consiglio utile"],
          "diet_tags": ["Vegetariano", "Senza Glutine"]
        }
      ]
    }
  `;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000); // 60 secondi timeout
    
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'Sei un assistente culinario esperto. Rispondi SOLO con JSON valido, senza markdown o backticks.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 8192,
        stream: false
      }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.text();
      console.error("DeepSeek API Error:", errorData);
      throw new Error(`Errore API DeepSeek: ${response.status}`);
    }

    const result = await response.json();
    
    // Extract the content from DeepSeek response
    const content = result.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("Nessuna risposta dall'AI");
    }

    // Clean the response - remove potential markdown formatting
    let cleanedContent = content.trim();
    
    // Remove markdown code blocks if present
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.slice(7);
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.slice(3);
    }
    if (cleanedContent.endsWith('```')) {
      cleanedContent = cleanedContent.slice(0, -3);
    }
    cleanedContent = cleanedContent.trim();

    const data = JSON.parse(cleanedContent) as RecipeResponse;
    
    // Validate response structure
    if (!data.recipes || !Array.isArray(data.recipes)) {
      throw new Error("Formato risposta non valido");
    }

    return data;

  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Impossibile generare le ricette al momento. Riprova.");
  }
};
