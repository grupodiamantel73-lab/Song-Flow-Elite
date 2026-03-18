import React, { useEffect, useState } from 'react';
import { coreAPI } from '../api/HGCoreAPI';
import { VoiceName } from '../types';
import { decodeAudioData } from '../services/audioUtils';

export const CreatorSplash: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 800),
      setTimeout(() => setStage(2), 2500),
      setTimeout(() => setStage(3), 4500),
      setTimeout(() => onComplete(), 7500),
    ];

    const triggerWelcomeVoice = async () => {
      try {
        const audioBase64 = await coreAPI.ia_generateVocals(
          "Bienvenido a la mejor app de tu vida. La gloria no es una meta, es nuestra estándar.", 
          VoiceName.Zephyr
        );
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const audioBuffer = await decodeAudioData(audioBase64, audioContext);
        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.start(0);
      } catch (e) {
        console.warn("Audio greeting waiting for user gesture...");
      }
    };
    
    triggerWelcomeVoice();
    return () => timers.forEach(t => clearTimeout(t));
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gamer-black z-[9999] flex flex-col items-center justify-center text-center p-6 overflow-hidden">
      <div className="absolute inset-0 emerald-grid opacity-20"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-neon via-antique-gold to-luxury-silver"></div>
      
      <div className="relative z-10 max-w-3xl">
        {stage >= 1 && (
          <div className="animate-in fade-in zoom-in duration-1000">
            <h2 className="text-antique-gold font-orbitron text-[10px] tracking-[1em] mb-8">QUIÉN MADRES HIZO ESTA APP?</h2>
            <h1 className="font-syncopate text-8xl font-black silver-text tracking-tighter mb-4 leading-none">
              ELITE <span className="text-emerald-neon">ENGINEERS</span>
            </h1>
          </div>
        )}
        
        {stage >= 2 && (
          <div className="animate-in slide-in-from-bottom-10 fade-in duration-1000 mb-12">
            <p className="text-2xl font-light italic text-emerald-neon/80 font-orbitron tracking-widest">
              "LA GLORIA NO ES UNA META, ES NUESTRA ESTÁNDAR."
            </p>
          </div>
        )}

        {stage >= 3 && (
          <div className="flex flex-col items-center gap-6 animate-pulse">
            <div className="h-[2px] w-80 bg-gradient-to-r from-transparent via-antique-gold to-transparent"></div>
            <p className="font-orbitron text-[9px] text-emerald-neon tracking-[0.6em]">
              SYNCHRONIZING_CORE_HEURISTICS...
            </p>
          </div>
        )}
      </div>

      <div className="absolute bottom-12 left-12 flex flex-col items-start opacity-30 font-mono text-[9px] tracking-widest text-luxury-silver">
        <span>HGCORE_ELITE_SYSTEM_V3.0_STABLE</span>
        <span className="text-emerald-neon">AUTOREPARABLE_ACTIVE</span>
      </div>
      
      <div className="absolute bottom-12 right-12 text-antique-gold/30 font-orbitron text-[8px] tracking-[1.5em]">
        ULTIMATE_QUALITY_ASSURED
      </div>
    </div>
  );
};