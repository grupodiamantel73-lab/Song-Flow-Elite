import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';
import { coreAPI } from './api/HGCoreAPI';
import { StudioWorkspace } from './components/StudioWorkspace';
import { CreatorSplash } from './components/CreatorSplash';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Session Restoration & Auto-Repair Routine
    const saved = localStorage.getItem('sonic_user');
    if (saved) {
      try {
        const profile = JSON.parse(saved);
        setUser(profile);
        // Trigger silent repair on existing projects
        coreAPI.repairProjectState('last_session');
      } catch (e) {
        localStorage.removeItem('sonic_user');
      }
    }
  }, []);

  const handleSocialLogin = async (provider: 'google' | 'apple' | 'microsoft') => {
    setLoading(true);
    try {
      const profile = await coreAPI.auth_socialLogin(provider);
      
      // Inject mock preferences for the recommendation engine
      const profileWithPrefs: UserProfile = {
        ...profile,
        preferences: {
          genres: ['Techno', 'Cyberpunk', 'Ambient', 'Industrial'],
          followedArtists: ['Gesaffelstein', 'Perturbator', 'Lorn', 'Carbon Based Lifeforms'],
          playbackHistory: [
            { songTitle: 'Hate or Glory', artist: 'Gesaffelstein', genre: 'Techno', timestamp: Date.now() - 100000 },
            { songTitle: 'Future Club', artist: 'Perturbator', genre: 'Synthwave', timestamp: Date.now() - 200000 },
            { songTitle: 'Acid Rain', artist: 'Lorn', genre: 'Electronic', timestamp: Date.now() - 300000 },
          ]
        }
      };

      setUser(profileWithPrefs);
      localStorage.setItem('sonic_user', JSON.stringify(profileWithPrefs));
    } catch (e) {
      console.error("[HGCORE] Social Auth Failure:", e);
    } finally {
      setLoading(false);
    }
  };

  if (showSplash) {
    return <CreatorSplash onComplete={() => setShowSplash(false)} />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gamer-black flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 emerald-grid opacity-10"></div>
        
        <div className="w-full max-w-lg glass-hud p-16 rounded-[4rem] shadow-[0_0_100px_rgba(80,200,120,0.15)] relative z-10 border border-emerald-neon/20 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-neon via-antique-gold to-luxury-silver rounded-[4.1rem] opacity-20 blur-2xl group-hover:opacity-50 transition-all duration-700"></div>
          
          <div className="text-center mb-16 relative">
            <h1 className="font-syncopate text-6xl font-black mb-2 tracking-tighter silver-text animate-pulse">
              SONIC<span className="text-emerald-neon">FLOW</span>
            </h1>
            <p className="font-orbitron text-[9px] text-antique-gold tracking-[0.8em] mt-6 uppercase">Elite Access Node</p>
          </div>

          <div className="space-y-6 relative">
            <button 
              onClick={() => handleSocialLogin('google')}
              disabled={loading}
              className="w-full py-5 px-8 btn-emerald rounded-[2rem] flex items-center justify-center gap-6 font-bold text-xs group/btn"
            >
              <svg className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.96 3.4-2.16 4.48-1.56 1.36-3.8 2.24-6.4 2.24-4.84 0-8.8-3.32-8.8-8.8s3.96-8.8 8.8-8.8c2.48 0 4.72.88 6.4 2.48l2.32-2.32C18.12 1.48 15.44 0 12.48 0 5.56 0 0 5.56 0 12.48S5.56 24.96 12.48 24.96c3.4 0 6.16-1.12 8.16-3.08 2.08-1.92 3.32-4.84 3.32-8.4 0-.6-.04-1.2-.12-1.76h-11.36z"/></svg>
              {loading ? 'SYNCHRONIZING...' : 'AUTHORIZE_VIA_GOOGLE'}
            </button>
            
            <button 
              onClick={() => handleSocialLogin('microsoft')}
              disabled={loading}
              className="w-full py-5 px-8 btn-gold rounded-[2rem] flex items-center justify-center gap-6 font-bold text-xs"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zM24 11.4H12.6V0H24v11.4z"/></svg>
              MICROSOFT_IDENTITY_HUB
            </button>

            <button 
              onClick={() => handleSocialLogin('apple')}
              disabled={loading}
              className="w-full py-5 px-8 bg-luxury-silver text-black rounded-[2rem] flex items-center justify-center gap-6 font-bold text-xs hover:brightness-125 transition-all shadow-xl"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05 1.78-3.21 1.78-1.15 0-1.54-.72-2.92-.72-1.39 0-1.83.7-2.92.7-1.1 0-2.1-.75-3.13-1.73C2.75 18.23 1 14.51 1 11.08c0-3.4 2.1-5.2 4.14-5.2 1.08 0 1.9.7 2.62.7.72 0 1.63-.75 2.87-.75 1.15 0 2.14.55 2.76 1.35-2.3 1.35-1.9 4.3.42 5.34-.84 1.95-2.03 3.86-3.76 5.56zm-1.85-15.6c-.1-.01-.21-.01-.32-.01-.76 0-1.54.43-2.03 1.04-.49.61-.74 1.4-.64 2.19.1.01.21.01.32.01.7 0 1.54-.4 1.98-1.01.44-.61.73-1.42.69-2.22z"/></svg>
              APPLE_SECURE_VAULT
            </button>
          </div>

          <div className="mt-16 border-t border-emerald-neon/10 pt-10">
            <p className="text-[7px] font-mono text-emerald-neon/50 text-center leading-relaxed tracking-[0.4em] uppercase">
              Engineered for Google Cloud Infrastructure<br/>
              "La gloria no es una meta, es nuestra estándar"
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <StudioWorkspace 
        user={user} 
        onLogout={() => { setUser(null); localStorage.removeItem('sonic_user'); }} 
      />
    </div>
  );
}