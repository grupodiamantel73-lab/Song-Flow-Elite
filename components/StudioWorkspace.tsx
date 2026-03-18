import React, { useState, useEffect } from 'react';
import { UserProfile, GeneratedLyrics, VoiceName } from '../types';
import { coreAPI } from '../api/HGCoreAPI';
import { AudioVisualizer } from './AudioVisualizer';
import { MusicRecommender } from './MusicRecommender';
import { Sparkles, X } from 'lucide-react';

interface WorkspaceProps {
  user: UserProfile;
  onLogout: () => void;
}

export const StudioWorkspace: React.FC<WorkspaceProps> = ({ user, onLogout }) => {
  const [topic, setTopic] = useState('');
  const [mood, setMood] = useState('CINEMATIC');
  const [lyrics, setLyrics] = useState<GeneratedLyrics | null>(null);
  const [blueprint, setBlueprint] = useState<string[]>([]);
  const [artworkUrl, setArtworkUrl] = useState<string | null>(null);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('ENGINE_READY_V3.0');
  const [loading, setLoading] = useState(false);
  const [luxuryActive, setLuxuryActive] = useState(false);
  const [showRecommender, setShowRecommender] = useState(false);

  const moods = ['CINEMATIC', 'NEURAL_DARK', 'EMERALD_LUXURY', 'GOLDEN_ERA', 'SILVER_VOX'];

  const initiateProduction = async () => {
    if(!topic) return;
    setLoading(true);
    setStatus('ALLOCATING_CLOUD_RESOURCES...');
    
    try {
      // Step 1: Neural Lyrics
      const genLyrics = await coreAPI.ia_generateLyricsWithMood(topic, mood);
      setLyrics(genLyrics);
      
      // Step 2: Blueprint Neural Schematics (God-tier 3)
      setStatus('MAPPING_SONIC_ARCHITECTURE...');
      const genBlueprint = await coreAPI.ia_generateBlueprint(genLyrics);
      setBlueprint(genBlueprint);
      
      // Step 3: Visual DNA
      setStatus('SYNTHESIZING_ARTWORK...');
      const genArt = await coreAPI.ia_generateArtwork(`${mood} Concept: ${topic}`);
      setArtworkUrl(genArt);
      
      // Step 4: Vocal Engine
      setStatus('ENGAGING_ZEPHYR_TTS...');
      const genAudio = await coreAPI.ia_generateVocals(genLyrics.content, VoiceName.Zephyr);
      
      // God-tier 1: Saturation check
      const finalAudio = luxuryActive ? await coreAPI.processAudioLuxury(genAudio) : genAudio;
      setAudioBase64(finalAudio);

      setStatus('STREAMS_STABLE_READY');
      coreAPI.cloud_syncState('current_project', { lyrics: genLyrics, mood });
    } catch (e) {
      console.error(e);
      setStatus('CRITICAL_RECOVERY_ENGAGED');
      coreAPI.repairProjectState('current_project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col p-8 gap-8 relative overflow-hidden">
      <div className="absolute inset-0 emerald-grid opacity-5 pointer-events-none"></div>

      {/* TOP HUD */}
      <header className="glass-hud p-8 rounded-[3rem] border-emerald-neon/40 flex items-center justify-between z-10">
        <div className="flex items-center gap-8">
          <div className="relative group">
            <div className="absolute -inset-2 bg-emerald-neon/30 blur-lg rounded-full animate-pulse group-hover:bg-antique-gold/30 transition-colors"></div>
            <div className="w-16 h-16 bg-gradient-to-tr from-emerald-neon to-antique-gold rounded-2xl flex items-center justify-center font-black text-black text-3xl relative z-10 shadow-2xl">S</div>
          </div>
          <div>
            <h1 className="font-syncopate text-2xl font-black silver-text tracking-tighter italic">
              SONICFLOW <span className="text-emerald-neon">ELITE</span>
            </h1>
            <p className="font-orbitron text-[8px] text-antique-gold tracking-[1em] mt-2">
              LICENSE: {user.tier.toUpperCase()} | OP: {user.name}
            </p>
          </div>
        </div>
        
        <div className="flex gap-6 items-center">
          <button 
            onClick={() => setShowRecommender(true)}
            className="flex items-center gap-3 px-6 py-3 bg-emerald-neon/10 border border-emerald-neon/30 rounded-2xl text-[10px] font-bold text-emerald-neon hover:bg-emerald-neon/20 transition-all group"
          >
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            OMNISOUND_RECS
          </button>
          <div className="flex flex-col items-end px-6 border-r border-emerald-neon/10">
             <span className="text-[9px] font-orbitron text-emerald-neon animate-pulse flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-emerald-neon rounded-full"></span> CLOUD_SYNC: ONLINE
             </span>
             <span className="text-[9px] font-orbitron text-luxury-silver opacity-50 mt-1 uppercase">Reparable Engine v3</span>
          </div>
          <button onClick={onLogout} className="px-10 py-3 btn-emerald rounded-2xl text-[10px] font-bold group">
            TERMINATE_SESSION
          </button>
        </div>
      </header>

      {/* MAIN CONSOLE */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden z-10">
        
        {/* INPUT COLUMN */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="glass-hud flex-1 p-10 rounded-[3.5rem] border-emerald-neon/20 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-20">
              <svg className="w-20 h-20 text-antique-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 3.45L19.15 19H4.85L12 5.45zM11 16h2v2h-2v-2zm0-7h2v5h-2V9z"/></svg>
            </div>
            
            <h2 className="font-syncopate text-[10px] font-bold text-antique-gold mb-10 tracking-[0.4em]">CONSOLE_CONTROL_PARAMETERS</h2>
            
            <div className="space-y-10 flex-1 flex flex-col">
              <div>
                <label className="text-[9px] font-orbitron text-luxury-silver mb-4 block tracking-widest uppercase">Select Mood Profile</label>
                <div className="flex flex-wrap gap-2">
                  {moods.map(m => (
                    <button 
                      key={m}
                      onClick={() => setMood(m)}
                      className={`px-5 py-2.5 rounded-xl text-[9px] font-orbitron transition-all border ${mood === m ? 'bg-emerald-neon text-black border-emerald-neon shadow-lg shadow-emerald-900/40' : 'bg-black/30 text-gray-500 border-white/5 hover:border-emerald-neon/30'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <label className="text-[9px] font-orbitron text-luxury-silver mb-4 block tracking-widest uppercase">Creative Injection Point</label>
                <textarea 
                  className="flex-1 w-full bg-black/60 border border-emerald-neon/10 rounded-[2rem] p-8 font-mono text-sm text-emerald-neon focus:outline-none focus:border-antique-gold transition-all resize-none custom-scrollbar"
                  placeholder="Insert core concept here..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between bg-black/40 p-6 rounded-3xl border border-white/5">
                <div>
                  <p className="text-[10px] font-bold text-luxury-silver">LUXURY_SATURATION</p>
                  <p className="text-[8px] text-gray-500 font-mono">ENHANCE HARMONICS (GOD-TIER)</p>
                </div>
                <button 
                  onClick={() => setLuxuryActive(!luxuryActive)}
                  className={`w-14 h-7 rounded-full transition-all relative ${luxuryActive ? 'bg-emerald-neon shadow-[0_0_15px_#50C878]' : 'bg-gray-800'}`}
                >
                  <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all ${luxuryActive ? 'left-8' : 'left-1'}`}></div>
                </button>
              </div>

              <button 
                onClick={initiateProduction}
                disabled={loading || !topic}
                className="w-full py-8 btn-gold rounded-[2.5rem] font-syncopate font-black text-xs tracking-[0.2em] shadow-2xl relative overflow-hidden group"
              >
                <span className="relative z-10">{loading ? 'COMPUTING_SIGNALS...' : 'INITIALIZE_PRODUCTION'}</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </button>
            </div>
          </div>

          <div className="glass-hud p-6 rounded-[2rem] border-emerald-neon/10 flex items-center justify-between shadow-inner">
            <span className="text-[8px] font-mono text-gray-600 tracking-widest uppercase">System Core Status</span>
            <span className="font-orbitron text-[9px] text-emerald-neon animate-pulse">&gt; {status}</span>
          </div>
        </div>

        {/* OUTPUT AREA */}
        <div className="lg:col-span-8 flex flex-col gap-8 overflow-hidden">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden">
            
            {/* VISUAL MONITOR */}
            <div className="glass-hud rounded-[3.5rem] relative overflow-hidden group border-white/5 shadow-2xl">
               {artworkUrl ? (
                 <img src={artworkUrl} className="w-full h-full object-cover transition-transform duration-[15s] group-hover:scale-125 group-hover:rotate-1" />
               ) : (
                 <div className="h-full flex flex-col items-center justify-center opacity-10">
                   <div className="w-32 h-32 border border-emerald-neon rounded-full animate-spin-slow"></div>
                   <p className="font-orbitron text-[9px] mt-10 tracking-[1.5em] uppercase">Visual_Void</p>
                 </div>
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-gamer-black via-transparent to-transparent"></div>
               {lyrics && (
                 <div className="absolute bottom-12 left-12 right-12">
                   <h2 className="font-syncopate text-5xl font-black silver-text tracking-tighter leading-none shadow-black drop-shadow-2xl">{lyrics.title}</h2>
                   <div className="flex flex-wrap gap-3 mt-6">
                     {lyrics.tags.map(t => <span key={t} className="px-5 py-2 bg-emerald-neon text-black font-orbitron text-[8px] rounded-full font-black uppercase tracking-widest">#{t}</span>)}
                   </div>
                 </div>
               )}
            </div>

            {/* NEURAL BLUEPRINT LOGS */}
            <div className="glass-hud rounded-[3.5rem] p-12 overflow-y-auto custom-scrollbar flex flex-col border-emerald-neon/10">
               <h3 className="font-syncopate text-[9px] text-antique-gold mb-10 tracking-[0.5em] flex items-center gap-4">
                 <span className="w-2 h-2 bg-emerald-neon rounded-full animate-pulse shadow-[0_0_10px_#50C878]"></span>
                 TECHNICAL_SCHEMATIC_OUTPUT
               </h3>
               
               {blueprint.length > 0 ? (
                 <div className="space-y-8">
                   <div className="p-6 bg-emerald-neon/5 border-l-2 border-emerald-neon rounded-r-2xl font-mono text-xs text-emerald-neon leading-relaxed">
                     <p className="text-[8px] opacity-40 mb-2 uppercase font-bold tracking-widest">Neural_Lyrics_Buffer</p>
                     {lyrics?.content}
                   </div>
                   
                   <div className="grid grid-cols-1 gap-4 mt-8">
                     {blueprint.map((step, idx) => (
                       <div key={idx} className="flex items-center gap-6 p-4 bg-black/40 rounded-2xl border border-white/5 group hover:border-antique-gold/30 transition-colors">
                         <span className="font-syncopate text-antique-gold opacity-30 text-lg">0{idx+1}</span>
                         <span className="font-mono text-[11px] text-luxury-silver group-hover:text-white transition-colors uppercase tracking-wider">{step}</span>
                       </div>
                     ))}
                   </div>
                 </div>
               ) : (
                 <div className="flex-1 flex flex-col items-center justify-center opacity-20 italic font-orbitron text-[10px] tracking-[1em]">
                    AWAITING_PRODUCTION_PULSE
                 </div>
               )}
            </div>
          </div>

          {/* MASTERING CONSOLE */}
          <div className="h-56 glass-hud rounded-[3.5rem] p-10 flex items-center gap-12 border-emerald-neon/10 shadow-[0_0_80px_rgba(80,200,120,0.1)]">
             <div className="flex-1 h-full bg-black/60 rounded-[2.5rem] relative overflow-hidden border border-white/5">
                <AudioVisualizer base64={audioBase64} isPlaying={status === 'STREAMS_STABLE_READY'} />
             </div>
             
             <div className="w-80 flex flex-col gap-4">
                <button 
                  onClick={() => lyrics && coreAPI.export_technicalBlueprint({
                    id: `ELITE_${Date.now()}`,
                    name: lyrics.title,
                    userId: user.id,
                    lyrics,
                    assets: [],
                    collaborators: [],
                    status: 'completed'
                  })}
                  disabled={!lyrics}
                  className="w-full py-5 btn-emerald rounded-2xl font-syncopate font-black text-[9px] tracking-widest disabled:opacity-10 shadow-lg"
                >
                  SAVE_TECH_BLUEPRINT
                </button>
                <button className="w-full py-5 btn-gold rounded-2xl font-syncopate font-black text-[9px] tracking-widest shadow-lg">
                  EXPORT_ELITE_WAV
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* SYSTEM METRICS FOOTER */}
      <footer className="text-[8px] font-orbitron text-gray-700 flex justify-between px-12 border-t border-emerald-neon/5 pt-8 z-10">
        <div className="flex items-center gap-10">
          <span className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-emerald-neon rounded-full shadow-[0_0_5px_#50C878]"></span> ARCHITECTURE: HGCORE_V3_ELITE</span>
          <span className="hidden md:block opacity-40">QUIÉN MADRES HIZO ESTA APP? ELITE ENGINEERS.</span>
        </div>
        <span className="silver-text font-black italic text-sm tracking-tighter">"LA_GLORIA_ES_NUESTRO_ESTANDAR"</span>
        <div className="flex items-center gap-6">
          <span className="text-antique-gold">ENCRYPTED_SIGNAL_STREAM: ACTIVE</span>
          <span className="opacity-40">U_ID: {user.id.toUpperCase()}</span>
        </div>
      </footer>

      {/* RECOMENDACIONES SIDE PANEL */}
      <div className={`fixed inset-y-0 right-0 w-[450px] z-50 transition-transform duration-700 ease-in-out ${showRecommender ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-gamer-black/80 backdrop-blur-3xl border-l border-emerald-neon/20 shadow-[-20px_0_100px_rgba(0,0,0,0.5)]"></div>
        <div className="relative h-full p-8 flex flex-col">
          <button 
            onClick={() => setShowRecommender(false)}
            className="absolute top-8 right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all group"
          >
            <X className="w-5 h-5 text-luxury-silver group-hover:rotate-90 transition-transform" />
          </button>
          
          <div className="flex-1 mt-12">
            <MusicRecommender user={user} />
          </div>
        </div>
      </div>

      {/* OVERLAY */}
      {showRecommender && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-700"
          onClick={() => setShowRecommender(false)}
        ></div>
      )}
    </div>
  );
};