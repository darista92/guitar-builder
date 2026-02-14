
import { GoogleGenAI, Type } from "@google/genai";
import { Note, ScaleType, Song } from "../types";

export const getMetalSongRecommendations = async (
  note: Note, 
  scale: ScaleType, 
  tuning: string
): Promise<Song[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Como experto en música heavy metal, proporciona una lista de exactamente 5 canciones famosas de metal que cumplan con TODOS estos criterios:
  1. Escritas en la tonalidad de ${note} ${scale === 'Ninguna' ? '' : scale}.
  2. Normalmente interpretadas o grabadas con la afinación ${tuning}.
  
  Enfócate en bandas icónicas (ej. Metallica, Iron Maiden, Megadeth, Slayer, Pantera, Avenged Sevenfold, Slipknot, Mastodon, etc.).
  
  Devuelve la respuesta como un array JSON de objetos con:
  - 'title': El título de la canción.
  - 'artist': El nombre de la banda.
  - 'description': Una breve explicación en ESPAÑOL de por qué encaja en esta tonalidad, escala y específicamente en la afinación ${tuning}.
  
  NO proporciones URLs. Yo generaré los enlaces de búsqueda basados en el título y el artista.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              artist: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ['title', 'artist', 'description'],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    const rawSongs = JSON.parse(text);
    
    return rawSongs.map((song: any) => ({
      ...song,
      youtubeUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(song.artist + ' ' + song.title + ' official music video')}`,
      tabUrl: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${encodeURIComponent(song.artist + ' ' + song.title + ' tab')}`
    }));
  } catch (error) {
    console.error("Error en recomendaciones de Gemini:", error);
    return [];
  }
};
