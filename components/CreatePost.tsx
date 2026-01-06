
import React, { useState } from 'react';
import { Upload, Film, Music as MusicIcon, X, Check, ArrowRight } from 'lucide-react';
import MusicSelector from './MusicSelector';
import { MusicTrack, AppView } from '../types';

interface CreatePostProps {
  onClose: () => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onClose }) => {
  const [selectedMusic, setSelectedMusic] = useState<MusicTrack | null>(null);
  const [isPickingMusic, setIsPickingMusic] = useState(false);
  const [description, setDescription] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-gaming font-bold text-[#F3A433] uppercase tracking-tighter neon-glow-orange">New Clip</h2>
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Share your epic plays</p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
        {/* Left Side: Video & Music Pick */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="aspect-[9/16] max-w-[320px] mx-auto w-full rounded-2xl border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center bg-zinc-900/20 backdrop-blur-md relative overflow-hidden group hover:border-[#F3A433]/50 transition-all">
            <div className="flex flex-col items-center gap-4 text-center px-8 z-10">
              <div className="w-16 h-16 rounded-full bg-[#F3A433]/10 flex items-center justify-center border border-[#F3A433]/20 group-hover:scale-110 transition-transform">
                <Film className="w-8 h-8 text-[#F3A433]" />
              </div>
              <div>
                <p className="font-bold text-white">Select Video</p>
                <p className="text-[10px] text-zinc-500 uppercase font-bold mt-1">MP4 or MOV • Max 100MB</p>
              </div>
            </div>
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="video/*" />
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-1">Selected Music</p>
            <button 
              onClick={() => setIsPickingMusic(true)}
              className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-[#F3A433]/50 transition-all group"
            >
              {selectedMusic ? (
                <div className="flex items-center gap-3">
                  <img src={selectedMusic.cover} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="text-left">
                    <p className="text-sm font-bold text-white">{selectedMusic.title}</p>
                    <p className="text-[10px] text-[#F3A433] uppercase font-bold">{selectedMusic.artist}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                    <MusicIcon className="w-5 h-5 text-zinc-500 group-hover:text-[#F3A433]" />
                  </div>
                  <p className="text-sm font-bold text-zinc-400 group-hover:text-white transition-colors">Add background music</p>
                </div>
              )}
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#F3A433]" />
            </button>
          </div>
        </div>

        {/* Right Side: Description & Settings */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-1">Clip Description</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What makes this clip elite? #gaming #clutch..."
              className="w-full h-32 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#F3A433]/50 resize-none transition-all"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <span className="text-sm font-bold text-zinc-300">Public visibility</span>
              <div className="w-10 h-5 bg-[#F3A433] rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-black rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <span className="text-sm font-bold text-zinc-300">Allow Duets</span>
              <div className="w-10 h-5 bg-zinc-800 rounded-full relative">
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-zinc-600 rounded-full"></div>
              </div>
            </div>
          </div>

          <button 
            onClick={handlePost}
            disabled={isPosting}
            className="w-full bg-[#F3A433] hover:bg-[#E29322] text-black font-black py-4 rounded-xl shadow-[0_0_30px_rgba(243,164,51,0.3)] transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isPosting ? (
              <>
                <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                <span>Uploading to server...</span>
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                <span>POST CLIP</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Music Picking Overlay */}
      {isPickingMusic && (
        <div className="fixed inset-0 z-50 p-4 lg:p-12 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg h-[80vh] relative">
            <MusicSelector 
              selectedId={selectedMusic?.id} 
              onSelect={(m) => {
                setSelectedMusic(m);
                setIsPickingMusic(false);
              }} 
            />
            <button 
              onClick={() => setIsPickingMusic(false)}
              className="absolute -top-12 right-0 flex items-center gap-2 text-white font-bold uppercase tracking-tighter hover:text-[#F3A433] transition-colors"
            >
              <X className="w-5 h-5" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
