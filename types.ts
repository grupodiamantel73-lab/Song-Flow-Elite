export type UserRole = 'producer' | 'engineer' | 'executive' | 'admin';
export type LicenseTier = 'starter' | 'pro' | 'enterprise';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tier: LicenseTier;
  avatar?: string;
  preferences?: {
    genres: string[];
    followedArtists: string[];
    playbackHistory: {
      songTitle: string;
      artist: string;
      genre: string;
      timestamp: number;
    }[];
  };
}

export interface Recommendation {
  id: string;
  type: 'song' | 'album' | 'artist';
  title: string;
  artist: string;
  genre: string;
  reason: string;
  imageUrl?: string;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
}

export interface GeneratedLyrics {
  title: string;
  content: string;
  style: string;
  tags: string[];
}

export interface ProductionAsset {
  id: string;
  type: 'vocals' | 'artwork' | 'blueprint' | 'master';
  url: string;
  createdAt: number;
}

export interface Project {
  id: string;
  name: string;
  userId: string;
  lyrics?: GeneratedLyrics;
  assets: ProductionAsset[];
  collaborators: string[];
  status: 'draft' | 'rendering' | 'completed';
}

export enum VoiceName {
  Puck = 'Puck',
  Charon = 'Charon',
  Kore = 'Kore',
  Fenrir = 'Fenrir',
  Zephyr = 'Zephyr'
}

export const AVAILABLE_VOICES = [
  { id: VoiceName.Fenrir, name: 'Fenrir', desc: 'Heavy / Dark / Masculine' },
  { id: VoiceName.Kore, name: 'Kore', desc: 'Soft / Melodic / Feminine' },
  { id: VoiceName.Puck, name: 'Puck', desc: 'Punchy / Pop / Neutral' },
  { id: VoiceName.Zephyr, name: 'Zephyr', desc: 'Warm / Airy / Clear' },
];