
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { GeneratedLyrics, VoiceName, UserProfile, RecommendationResponse } from "../types";

// Note: GoogleGenAI instances are now created inside functions to ensure fresh API key usage.

export const getMusicRecommendations = async (user: UserProfile): Promise<RecommendationResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelId = "gemini-3-flash-preview";

  const history = user.preferences?.playbackHistory.map(h => `${h.songTitle} by ${h.artist} (${h.genre})`).join(", ") || "No history";
  const genres = user.preferences?.genres.join(", ") || "No preferred genres";
  const artists = user.preferences?.followedArtists.join(", ") || "No followed artists";

  const prompt = `
    Actúa como un curador de música de élite para OmniSound.
    Analiza el siguiente perfil de usuario y genera 5 recomendaciones personalizadas (canciones, álbumes o artistas).
    
    Historial de reproducción: ${history}
    Géneros preferidos: ${genres}
    Artistas seguidos: ${artists}
    
    Reglas:
    1. Las recomendaciones deben ser variadas (mezcla de canciones, álbumes y artistas).
    2. Proporciona una razón convincente de por qué al usuario le gustaría cada recomendación basada en su historial.
    3. El tono debe ser sofisticado y profesional.
    4. Devuelve el resultado estrictamente en formato JSON.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING, enum: ["song", "album", "artist"] },
                title: { type: Type.STRING },
                artist: { type: Type.STRING },
                genre: { type: Type.STRING },
                reason: { type: Type.STRING },
                imageUrl: { type: Type.STRING }
              },
              required: ["id", "type", "title", "artist", "genre", "reason"]
            }
          }
        },
        required: ["recommendations"]
      }
    }
  });

  const jsonText = response.text || '{"recommendations": []}';
  try {
    return JSON.parse(jsonText) as RecommendationResponse;
  } catch (e) {
    console.error("Failed to parse recommendations JSON", e);
    throw new Error("Error al generar recomendaciones.");
  }
};

export const generateLyrics = async (topic: string, genre: string): Promise<GeneratedLyrics> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelId = "gemini-3-flash-preview";
  
  const prompt = `
    Actúa como un compositor musical galardonado y experto en el género ${genre}.
    Escribe una letra de canción completa sobre: "${topic}".
    
    Reglas:
    1. La letra debe tener una estructura clara: Estrofa 1, Coro, Estrofa 2, Coro, Puente, Outro.
    2. Usa rimas creativas y un ritmo (flow) que enganche.
    3. El tono debe ser "Top", profesional y emocionante.
    4. NO incluyas instrucciones de acordes, solo la letra y las etiquetas de estructura (ej: [Coro]).
    5. Titula la canción de forma creativa.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.STRING, description: "La letra completa de la canción con saltos de línea" },
          style: { type: Type.STRING, description: "Una breve descripción del estilo musical sugerido" }
        },
        required: ["title", "content", "style"]
      }
    }
  });

  // Extract text content using the .text property
  const jsonText = response.text || "{}";
  try {
    return JSON.parse(jsonText) as GeneratedLyrics;
  } catch (e) {
    console.error("Failed to parse lyrics JSON", e);
    throw new Error("Error al generar la letra. Inténtalo de nuevo.");
  }
};

export const generateSpeech = async (text: string, voiceName: VoiceName): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelId = "gemini-2.5-flash-preview-tts";

  // Clean up text for TTS
  const cleanText = text.replace(/\[.*?\]/g, '').trim(); 

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: [{ parts: [{ text: cleanText }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName },
          },
        },
      },
    });

    // Extract raw PCM audio data (base64)
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (!base64Audio) {
      throw new Error("No se generó audio.");
    }

    return base64Audio;
  } catch (error) {
    console.error("TTS Generation Error:", error);
    throw error;
  }
};
