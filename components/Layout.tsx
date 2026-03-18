import React from 'react';
import { UserProfile } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: UserProfile;
}

export const Layout: React.FC<LayoutProps> = ({ children, user }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="h-20 glass border-b border-white/5 px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <div className="font-orbitron text-2xl font-black flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-blue animate-spin-slow"></div>
            <span className="hidden sm:inline tracking-tighter">SONICFLOW <span className="text-neon-purple">PRO</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8 ml-10">
            {['WORKSPACE', 'VAULT', 'ANALYTICS', 'ENGINE'].map(item => (
              <a key={item} href="#" className="text-[10px] font-orbitron font-bold tracking-[0.2em] text-gray-400 hover:text-neon-blue transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold">{user.name}</p>
            <p className="text-[10px] text-neon-blue font-mono">{user.tier.toUpperCase()} MEMBER</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-accent border border-white/10 flex items-center justify-center font-orbitron text-neon-purple font-bold">
            {user.name[0]}
          </div>
        </div>
      </header>
      
      <main className="flex-1 relative">
        {children}
      </main>
      
      <footer className="h-10 bg-black/80 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-8 text-[8px] font-mono text-gray-500 uppercase tracking-widest">
        <span>© 2025 SONICFLOW CLOUD INFRASTRUCTURE</span>
        <div className="flex gap-4">
          <span className="text-green-500 animate-pulse">● CLOUD_SYNC_ACTIVE</span>
          <span>LATENCY: 12ms</span>
        </div>
      </footer>
    </div>
  );
};