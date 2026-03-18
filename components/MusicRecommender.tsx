import React, { useState, useEffect } from 'react';
import { UserProfile, Recommendation } from '../types';
import { getMusicRecommendations } from '../services/geminiService';
import { Music, Disc, User, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';

interface MusicRecommenderProps {
  user: UserProfile;
}

export const MusicRecommender: React.FC<MusicRecommenderProps> = ({ user }) => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getMusicRecommendations(user);
      setRecommendations(response.recommendations);
    } catch (err) {
      setError('No se pudieron cargar las recomendaciones.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [user.id]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'song': return <Music className="w-4 h-4" />;
      case 'album': return <Disc className="w-4 h-4" />;
      case 'artist': return <User className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="glass-hud rounded-[2rem] p-8 border border-emerald-neon/20 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-syncopate text-xl font-bold silver-text flex items-center gap-3">
            <Sparkles className="text-emerald-neon animate-pulse" />
            OMNISOUND_RECS
          </h2>
          <p className="font-orbitron text-[8px] text-antique-gold tracking-[0.4em] mt-1 uppercase">
            AI-Driven Curated Intelligence
          </p>
        </div>
        <button 
          onClick={fetchRecommendations}
          disabled={loading}
          className="p-3 rounded-full border border-emerald-neon/30 hover:bg-emerald-neon/10 transition-all group"
        >
          <RefreshCw className={`w-4 h-4 text-emerald-neon ${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
        </button>
      </div>

      {error && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-red-400 text-xs font-mono uppercase tracking-widest">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex-1 space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-20 bg-emerald-neon/5 rounded-xl animate-pulse border border-emerald-neon/10"></div>
          ))}
        </div>
      ) : (
        <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
          {recommendations.map((rec) => (
            <div 
              key={rec.id}
              className="group relative p-4 rounded-xl border border-white/5 hover:border-emerald-neon/30 hover:bg-emerald-neon/5 transition-all cursor-pointer overflow-hidden"
            >
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 rounded-lg bg-gamer-black border border-emerald-neon/20 flex items-center justify-center text-emerald-neon group-hover:scale-110 transition-transform">
                  {getIcon(rec.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white truncate group-hover:text-emerald-neon transition-colors">
                      {rec.title}
                    </h3>
                    <span className="text-[8px] font-mono text-antique-gold uppercase tracking-tighter border border-antique-gold/30 px-2 py-0.5 rounded">
                      {rec.type}
                    </span>
                  </div>
                  <p className="text-xs text-luxury-silver/70 truncate">{rec.artist} • {rec.genre}</p>
                  <p className="text-[10px] text-luxury-silver/40 mt-2 italic leading-relaxed line-clamp-2 group-hover:text-luxury-silver/60 transition-colors">
                    "{rec.reason}"
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-neon/20 group-hover:text-emerald-neon group-hover:translate-x-1 transition-all self-center" />
              </div>
              
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-neon/0 via-emerald-neon/5 to-emerald-neon/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-emerald-neon/10">
        <div className="flex items-center justify-between text-[8px] font-mono text-emerald-neon/40 uppercase tracking-[0.2em]">
          <span>Neural Engine: Gemini-3-Flash</span>
          <span>Status: Optimized</span>
        </div>
      </div>
    </div>
  );
};
