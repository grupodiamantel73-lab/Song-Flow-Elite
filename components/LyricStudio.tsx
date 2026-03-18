import React, { useState } from 'react';
import { generateLyrics } from '../services/geminiService';
import { GeneratedLyrics } from '../types';

interface LyricStudioProps {
  onLyricsGenerated: (lyrics: GeneratedLyrics) => void;
}

export const LyricStudio: React.FC<LyricStudioProps> = ({ onLyricsGenerated }) => {
  const [topic, setTopic] = useState('');
  const [genre, setGenre] = useState('Trap Latino');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const result = await generateLyrics(topic, genre);
      onLyricsGenerated(result);
    } catch (err) {
      setError("Error al conectar con el estudio creativo. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const genres = ["Trap Latino", "Reggaeton", "Hip Hop", "Pop Urbano", "Corridos Tumbados", "R&B", "Synthwave", "Rock Alternativo"];

  return (
    <div className="bg-surface p-6 rounded-2xl border border-white/10 shadow-xl">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
        <span className="text-neon-purple">///</span> Estudio de Composición
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Género / Vibe</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`text-xs py-2 px-3 rounded border transition-all ${
                  genre === g 
                  ? 'bg-white text-black border-white font-bold' 
                  : 'bg-transparent text-gray-400 border-white/20 hover:border-white/50'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tema de la Canción</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Ej: Ganar el campeonato, un amor de verano en Madrid, el futuro de la IA..."
            className="w-full bg-deep-space border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all h-32 resize-none"
          />
        </div>

        {error && (
          <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading || !topic}
          className="w-full relative group overflow-hidden rounded-xl bg-white text-black font-bold py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className={`absolute inset-0 bg-gradient-to-r from-neon-purple via-pink-500 to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${loading ? 'opacity-100 animate-pulse' : ''}`} />
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                COMPONIENDO HIT...
              </>
            ) : (
              <>
                GENERAR LETRA
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};