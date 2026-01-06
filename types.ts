
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  followersCount: number;
  isMonetized: boolean;
  balance: number;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: string;
}

export interface Video {
  id: string;
  url: string;
  author: {
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  description: string;
  tags: string[];
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
  music: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export enum AppView {
  FEED = 'feed',
  DISCOVER = 'discover',
  LIVE = 'live',
  COACH = 'coach',
  PROFILE = 'profile',
  CREATE = 'create',
  MONETIZATION = 'monetization'
}
