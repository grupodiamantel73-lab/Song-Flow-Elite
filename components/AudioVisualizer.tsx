import React, { useRef, useEffect } from 'react';
import { decodeAudioData } from '../services/audioUtils';

interface VisualizerProps {
  base64: string | null;
  isPlaying: boolean;
}

export const AudioVisualizer: React.FC<VisualizerProps> = ({ base64, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  useEffect(() => {
    if (base64 && isPlaying) {
      play();
    } else {
      stop();
    }
    return () => stop();
  }, [base64, isPlaying]);

  const stop = () => {
    if (sourceRef.current) {
      try { sourceRef.current.stop(); } catch(e) {}
      sourceRef.current.disconnect();
    }
    sourceRef.current = null;
  };

  const play = async () => {
    if (!base64) return;
    if (!audioContextRef.current) audioContextRef.current = new AudioContext();
    const ctx = audioContextRef.current;
    
    const buffer = await decodeAudioData(base64, ctx);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);
    analyser.connect(ctx.destination);
    
    sourceRef.current = source;
    analyserRef.current = analyser;
    source.start(0);
    draw();
  };

  const draw = () => {
    if (!canvasRef.current || !analyserRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      if (!isPlaying) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      requestAnimationFrame(render);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 2;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * canvas.height;
        
        // ELITE GRADIENT: Emerald to Gold
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, '#50C878'); // Emerald
        gradient.addColorStop(0.5, '#CFB53B'); // Antique Gold
        gradient.addColorStop(1, '#ffffff'); // Silver Highlight

        ctx.fillStyle = gradient;
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#50C878';
        
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth + 1;
      }
    };
    render();
  };

  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <canvas ref={canvasRef} className="w-full h-full" width={1600} height={400} />
      {!base64 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center font-orbitron text-[10px] text-emerald-neon opacity-20 tracking-[1.5em] animate-pulse">
          <div className="w-48 h-1 bg-emerald-neon mb-4"></div>
          MASTER_SIGNAL_VOID
        </div>
      )}
    </div>
  );
};