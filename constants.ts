
import { Video, MusicTrack } from './types';

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    url: 'https://cdn.pixabay.com/video/2024/05/23/213327_tiny.mp4',
    author: {
      name: 'CyberNinja_99',
      avatar: 'https://picsum.photos/seed/ninja/100',
      isVerified: true
    },
    description: 'Ultra 4K gameplay - Cinematic Clutch! 🏆 #gaming #4K #clutch #XaytiXX',
    tags: ['gaming', '4K', 'clutch'],
    stats: {
      likes: 125400,
      comments: 3200,
      shares: 1200
    },
    music: 'Phonk Killer - Tokyo Drift Remix'
  },
  {
    id: '2',
    url: 'https://cdn.pixabay.com/video/2021/03/17/68371-526437616_tiny.mp4',
    author: {
      name: 'TheGlitch',
      avatar: 'https://picsum.photos/seed/glitch/100',
      isVerified: false
    },
    description: 'Neon City Night Vibes - Max Graphics. 💀 #rtx #future #cyberpunk',
    tags: ['rtx', 'future', 'cyberpunk'],
    stats: {
      likes: 45000,
      comments: 890,
      shares: 450
    },
    music: 'Kevin MacLeod - Ambient Chill'
  },
  {
    id: '3',
    url: 'https://cdn.pixabay.com/video/2023/10/22/186088-877286395_tiny.mp4',
    author: {
      name: 'EvoProX',
      avatar: 'https://picsum.photos/seed/evo/100',
      isVerified: true
    },
    description: 'Tactical Precision - Training in 8K. 🔥 #aimlab #pro #gamer',
    tags: ['aimlab', 'pro', 'gamer'],
    stats: {
      likes: 89000,
      comments: 1500,
      shares: 3200
    },
    music: 'Hyperpop Beats 2024'
  }
];

export const MOCK_MUSIC: MusicTrack[] = [
  { id: 'm1', title: 'Cyber-Clutch', artist: 'Glitch Mode', cover: 'https://picsum.photos/seed/m1/100', duration: '0:30' },
  { id: 'm2', title: 'Phonk Warrior', artist: 'VibeStation', cover: 'https://picsum.photos/seed/m2/100', duration: '0:45' },
  { id: 'm3', title: 'Neon Nights', artist: 'SynthPulse', cover: 'https://picsum.photos/seed/m3/100', duration: '0:28' },
  { id: 'm4', title: 'Headshot Anthem', artist: 'FragMaster', cover: 'https://picsum.photos/seed/m4/100', duration: '0:35' },
  { id: 'm5', title: 'Boss Music', artist: 'RaidBoss', cover: 'https://picsum.photos/seed/m5/100', duration: '0:50' },
];
