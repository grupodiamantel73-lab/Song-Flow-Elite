
import React, { useState } from 'react';
import { generateSpeech } from '../services/geminiService';
import { decodeAudioData } from '../services/audioUtils';
import { GeneratedLyrics, AVAILABLE_VOICES, VoiceName } from '../types';

interface VocalSynthesizerProps {
  lyrics: GeneratedLyrics | null;
  onAudioGenerated: (buffer: AudioBuffer) => void;
  onPlay: () => void;
}

export const VocalSynthesizer: React.FC<VocalSynthesizerProps> = ({ lyrics, onAudioGenerated, onPlay }) => {
  const [selectedVoice, setSelectedVoice] = useState<VoiceName>(VoiceName.Kore);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateAudio = async () => {
    if (!lyrics) return;

    setLoading(true);
    setError(null);

    try {
      const base64Audio = await generateSpeech(lyrics.content, selectedVoice);
      
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 24000 // Gemini usually outputs 24k by default for 2.5 flash tts
      });
      
      // Fix: decodeAudioData expects 2 arguments as per services/audioUtils.ts definition
      const buffer = await decodeAudioData(base64Audio, audioContext);
      onAudioGenerated(buffer);
      onPlay(); // Auto start visuals/playback signal
    } catch (err) {
      console.error(err);
      setError("Error al sintetizar la voz. Verifica tu conexión.");
    } finally {
      setLoading(false);
    }
  };

  if (!lyrics) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-500 p-8 border border-white/5 rounded-2xl border-dashed">
        <svg className="w-12 h-12 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
        <p className="text-center font-medium">Primero debes generar una letra en la pestaña anterior.</p>
      </div>
    );
  }

  return (
    <div className="bg-surface p-6 rounded-2xl border border-white/10 shadow-xl">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
        <span className="text-neon-blue">///</span> Sintetizador Vocal
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Seleccionar Artista IA</label>
          <div className="space-y-3">
            {AVAILABLE_VOICES.map((voice) => (
              <div 
                key={voice.id}
                onClick={() => setSelectedVoice(voice.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group ${
                  selectedVoice === voice.id 
                  ? 'bg-white/10 border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.2)]' 
                  : 'bg-deep-space border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                    selectedVoice === voice.id ? 'bg-neon-blue text-black' : 'bg-white/10 text-gray-400'
                  }`}>
                    {voice.name[0]}
                  </div>
                  <div>
                    <h3 className={`font-bold ${selectedVoice === voice.id ? 'text-white' : 'text-gray-300'}`}>
                      {voice.name}
                    </h3>
                    {/* Fix: use 'desc' property from AVAILABLE_VOICES instead of 'description' */}
                    <p className="text-xs text-gray-500">{voice.desc}</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selectedVoice === voice.id ? 'border-neon-blue' : 'border-gray-600'
                }`}>
                  {selectedVoice === voice.id && <div className="w-2 h-2 rounded-full bg-neon-blue" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerateAudio}
          disabled={loading}
          className="w-full relative group overflow-hidden rounded-xl bg-white text-black font-bold py-4 disabled:opacity-50"
        >
          <div className={`absolute inset-0 bg-gradient-to-r from-neon-blue via-cyan-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${loading ? 'opacity-100 animate-pulse' : ''}`} />
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                RENDERIZANDO AUDIO...
              </>
            ) : (
              <>
                PRODUCIR TRACK
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};
