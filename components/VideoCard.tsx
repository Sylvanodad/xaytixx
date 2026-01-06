
import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Music, CheckCircle2, Plus, Zap } from 'lucide-react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.6,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(e => console.log('Autoplay blocked'));
          setIsPlaying(true);
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, options);
    if (cardRef.current) observer.observe(cardRef.current);

    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  return (
    <div 
      ref={cardRef} 
      className="video-item relative w-full flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Dynamic Background Glow matching the video content feel */}
      <div className="absolute inset-0 bg-[#F3A433]/5 z-0 pointer-events-none opacity-20"></div>

      {/* Video Player Container with "HD" frame effect */}
      <div className="relative h-full w-full max-w-[500px] flex items-center justify-center bg-black shadow-[0_0_100px_rgba(0,0,0,0.9)] border-x border-zinc-800/10">
        
        {/* Quality Enhancement Overlay (CSS Filters for "HD" crispness) */}
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
          {/* Subtle Sharpening / Contrast Enhancement filter applied via CSS */}
          <style>{`
            .video-enhanced {
              filter: contrast(1.1) brightness(1.05) saturate(1.1);
              image-rendering: high-quality;
            }
          `}</style>
        </div>

        <video
          ref={videoRef}
          src={video.url}
          loop
          className="h-full w-full object-cover cursor-pointer video-enhanced transition-all duration-500"
          onClick={togglePlay}
          playsInline
        />
        
        {/* HD / Quality Badges */}
        <div className="absolute top-20 left-4 z-[5] flex gap-2 pointer-events-none">
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/20">
            <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-white uppercase tracking-tighter">HD Rendering</span>
          </div>
          <div className="flex items-center gap-1 bg-[#F3A433]/80 backdrop-blur-md px-2 py-0.5 rounded border border-black/20">
            <Zap className="w-2.5 h-2.5 text-black fill-current" />
            <span className="text-[10px] font-bold text-black uppercase tracking-tighter">ULTRA 4K</span>
          </div>
        </div>

        {/* Playback Indicator */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] pointer-events-none z-10 transition-all">
            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[22px] border-l-white border-b-[12px] border-b-transparent ml-2 shadow-lg"></div>
            </div>
          </div>
        )}
      </div>

      {/* Interactions Overlay - Glassmorphic Style */}
      <div className="absolute bottom-24 md:bottom-12 right-6 flex flex-col items-center gap-6 z-20">
        <div className="flex flex-col items-center gap-1 group">
          <div className="relative">
            <div className="p-0.5 rounded-full bg-gradient-to-tr from-[#F3A433] via-white to-[#F3A433] shadow-[0_0_15px_rgba(243,164,51,0.4)] animate-pulse-slow">
               <img 
                src={video.author.avatar} 
                alt={video.author.name} 
                className="w-14 h-14 rounded-full border-2 border-black object-cover"
              />
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#F3A433] rounded-full p-1 text-black shadow-[0_0_10px_rgba(243,164,51,0.8)] border border-black">
              <Plus className="w-3 h-3 stroke-[3]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button 
            onClick={() => setLiked(!liked)}
            className={`p-3.5 rounded-full bg-black/50 backdrop-blur-2xl border border-white/10 transition-all shadow-xl group/btn ${liked ? 'text-red-500 scale-110 shadow-[0_0_25px_rgba(239,68,68,0.5)]' : 'text-white hover:text-red-400 hover:border-red-500/30'}`}
          >
            <Heart className={`w-7 h-7 ${liked ? 'fill-current' : ''} transition-transform group-active/btn:scale-125`} />
          </button>
          <span className="text-[11px] font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-white tracking-wider">{formatNumber(video.stats.likes + (liked ? 1 : 0))}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="p-3.5 rounded-full bg-black/50 backdrop-blur-2xl border border-white/10 text-white hover:text-blue-400 hover:border-blue-500/30 transition-all shadow-xl">
            <MessageCircle className="w-7 h-7" />
          </button>
          <span className="text-[11px] font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-white tracking-wider">{formatNumber(video.stats.comments)}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="p-3.5 rounded-full bg-black/50 backdrop-blur-2xl border border-white/10 text-white hover:text-[#F3A433] hover:border-[#F3A433]/30 transition-all shadow-xl">
            <Share2 className="w-7 h-7" />
          </button>
          <span className="text-[11px] font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-white tracking-wider">{formatNumber(video.stats.shares)}</span>
        </div>

        <div className="mt-4 animate-spin-slow">
           <div className="w-12 h-12 rounded-full border-4 border-[#F3A433]/30 p-1 bg-black/50 backdrop-blur-md">
             <div className="w-full h-full rounded-full bg-zinc-800 overflow-hidden shadow-inner">
               <img src={video.author.avatar} className="w-full h-full object-cover grayscale brightness-125 opacity-70" />
             </div>
           </div>
        </div>
      </div>

      {/* Content Overlay - Cinematic Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none z-10 flex flex-col justify-end p-6 md:p-10 pb-20 md:pb-16">
        <div className="flex flex-col gap-3 max-w-xl pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="bg-[#F3A433] text-black text-[9px] font-black px-2 py-0.5 rounded tracking-tighter uppercase shadow-[0_0_10px_rgba(243,164,51,0.5)]">ELITE PRO</span>
            <h3 className="font-bold text-2xl font-gaming drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-tight text-white">@{video.author.name}</h3>
            {video.author.isVerified && <CheckCircle2 className="w-5 h-5 text-blue-400 fill-current drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]" />}
          </div>
          
          <p className="text-[15px] leading-relaxed text-zinc-50 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] max-w-[90%] font-semibold tracking-wide">
            {video.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {video.tags.map(tag => (
              <span key={tag} className="text-xs font-black text-[#F3A433] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] uppercase">#{tag}</span>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-4 bg-black/60 backdrop-blur-xl border border-white/20 rounded-full px-5 py-2.5 w-fit shadow-2xl">
            <div className="w-5 h-5 flex items-center justify-center relative">
              <Music className="w-4 h-4 text-[#F3A433] animate-pulse" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#F3A433] rounded-full blur-[2px] opacity-40"></div>
            </div>
            <div className="overflow-hidden whitespace-nowrap">
              <div className="animate-marquee inline-block pr-8">
                <span className="text-[11px] font-black tracking-[0.1em] uppercase text-zinc-100">{video.music}</span>
              </div>
              <div className="animate-marquee inline-block pr-8">
                <span className="text-[11px] font-black tracking-[0.1em] uppercase text-zinc-100">{video.music}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 8s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default VideoCard;
