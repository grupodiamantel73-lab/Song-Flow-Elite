
import React, { useState } from 'react';
import { coreAPI } from '../api/HGCoreAPI';
import { UserProfile } from '../types';

interface AuthProps {
  onAuthSuccess: (user: UserProfile) => void;
}

export const AuthSystem: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await coreAPI.auth_login(email);
      onAuthSuccess(user);
    } catch (err) {
      alert('Error connecting to HGCore Auth');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'apple' | 'microsoft') => {
    setLoading(true);
    try {
      const user = await coreAPI.auth_socialLogin(provider);
      onAuthSuccess(user);
    } catch (err) {
      console.error("[HGCORE] Social Auth Failure:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md p-8 rounded-3xl bg-surface border border-white/10 shadow-2xl backdrop-blur-xl">
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-emerald-neon to-antique-gold rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-4">
             <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 20m0 0c1.398 0 2.751-.183 4.032-.532m-6.785-5.645L12 11m4 4.5V9a5 5 0 10-10 0v6a3 3 0 013 3h4a3 3 0 013-3V9a5 5 0 00-10 0v6" /></svg>
          </div>
          <h2 className="text-3xl font-bold silver-text">Bienvenido</h2>
          <p className="text-gray-400 mt-2 font-orbitron text-[10px] tracking-widest uppercase">SonicFlow Studio Cloud</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">E-mail Corporativo</label>
            <input 
              type="email" 
              required
              placeholder="user@hgcore.cloud"
              className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-neon transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-emerald-neon text-black font-bold rounded-xl hover:brightness-110 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(80,200,120,0.3)]"
          >
            {loading ? 'CONECTANDO...' : 'INICIAR SESIÓN'}
          </button>
        </form>

        <div className="mt-8 space-y-4">
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink mx-4 text-[10px] text-gray-500 uppercase tracking-widest">O acceder vía</span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <button 
              onClick={() => handleSocialLogin('google')}
              disabled={loading}
              className="flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group disabled:opacity-50"
              title="Google"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.96 3.4-2.16 4.48-1.56 1.36-3.8 2.24-6.4 2.24-4.84 0-8.8-3.32-8.8-8.8s3.96-8.8 8.8-8.8c2.48 0 4.72.88 6.4 2.48l2.32-2.32C18.12 1.48 15.44 0 12.48 0 5.56 0 0 5.56 0 12.48S5.56 24.96 12.48 24.96c3.4 0 6.16-1.12 8.16-3.08 2.08-1.92 3.32-4.84 3.32-8.4 0-.6-.04-1.2-.12-1.76h-11.36z"/></svg>
            </button>
            <button 
              onClick={() => handleSocialLogin('microsoft')}
              disabled={loading}
              className="flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group disabled:opacity-50"
              title="Microsoft"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zM24 11.4H12.6V0H24v11.4z"/></svg>
            </button>
            <button 
              onClick={() => handleSocialLogin('apple')}
              disabled={loading}
              className="flex items-center justify-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group disabled:opacity-50"
              title="Apple"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05 1.78-3.21 1.78-1.15 0-1.54-.72-2.92-.72-1.39 0-1.83.7-2.92.7-1.1 0-2.1-.75-3.13-1.73C2.75 18.23 1 14.51 1 11.08c0-3.4 2.1-5.2 4.14-5.2 1.08 0 1.9.7 2.62.7.72 0 1.63-.75 2.87-.75 1.15 0 2.14.55 2.76 1.35-2.3 1.35-1.9 4.3.42 5.34-.84 1.95-2.03 3.86-3.76 5.56zm-1.85-15.6c-.1-.01-.21-.01-.32-.01-.76 0-1.54.43-2.03 1.04-.49.61-.74 1.4-.64 2.19.1.01.21.01.32.01.7 0 1.54-.4 1.98-1.01.44-.61.73-1.42.69-2.22z"/></svg>
            </button>
          </div>
        </div>
        
        <div className="mt-8 flex justify-between text-xs text-gray-500 font-mono">
          <span>HGCore Unified API</span>
          <span>v2.5.0 STABLE</span>
        </div>
      </div>
    </div>
  );
};
