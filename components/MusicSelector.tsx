
import React, { useState } from 'react';
import { Music, Play, Check, Search, Volume2 } from 'lucide-react';
import { MOCK_MUSIC } from '../constants';
import { MusicTrack } from '../types';

interface MusicSelectorProps {
  onSelect: (track: MusicTrack) => void;
  selectedId?: string;
}

const MusicSelector: React.FC<MusicSelectorProps> = ({ onSelect, selectedId }) => {
  const [search, setSearch] = useState('');

  const filtered = MOCK_MUSIC.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center gap-2 mb-4">
          <Music className="w-5 h-5 text-[#F3A433]" />
          <h3 className="font-gaming font-bold text-lg text-white uppercase tracking-tight">Select Soundtrack</h3>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search sounds..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/40 border border-zinc-700 rounded-lg py-2 px-10 text-sm focus:outline-none focus:ring-1 focus:ring-[#F3A433]"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-1">
        {filtered.map((track) => (
          <button
            key={track.id}
            onClick={() => onSelect(track)}
            className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all border ${
              selectedId === track.id 
                ? 'bg-[#F3A433]/20 border-[#F3A433]/50' 
                : 'border-transparent hover:bg-zinc-800'
            }`}
          >
            <div className="relative group/cover">
              <img src={track.cover} alt={track.title} className="w-12 h-12 rounded-lg object-cover border border-zinc-700" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/cover:opacity-100 transition-opacity rounded-lg">
                <Play className="w-4 h-4 text-white fill-current" />
              </div>
            </div>
            
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-bold text-white truncate">{track.title}</p>
              <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">{track.artist}</p>
            </div>

            <div className="flex items-center gap-3 pr-2">
              <span className="text-[10px] font-bold text-zinc-500">{track.duration}</span>
              {selectedId === track.id ? (
                <div className="w-6 h-6 rounded-full bg-[#F3A433] flex items-center justify-center">
                  <Check className="w-4 h-4 text-black stroke-[3]" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center group-hover:border-[#F3A433]/50 transition-colors">
                  <Volume2 className="w-3 h-3 text-zinc-500 group-hover:text-[#F3A433]" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MusicSelector;
