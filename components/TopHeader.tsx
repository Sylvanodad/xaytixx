
import React, { useState } from 'react';
import { Search, Bell, Bot, LogOut } from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../contexts/AuthContext';

interface TopHeaderProps {
  onOpenCoach: () => void;
}

const TopHeader: React.FC<TopHeaderProps> = ({ onOpenCoach }) => {
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/30 bg-black/40 backdrop-blur-xl z-30 sticky top-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center hover:opacity-80 transition-opacity cursor-pointer">
          <Logo className="h-7 md:h-9 filter drop-shadow-[0_0_8px_rgba(243,164,51,0.5)]" />
        </div>
        <h1 className="text-2xl font-gaming font-bold tracking-tighter hidden sm:block ml-1 uppercase">
          XAYTI<span className="text-[#F3A433] neon-glow-orange">XX</span>
        </h1>
      </div>

      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative group">
          <input
            type="text"
            placeholder="Search zones, clips, squads..."
            className="w-full bg-zinc-900/30 border border-zinc-800/50 rounded-lg py-2 px-10 focus:outline-none focus:ring-1 focus:ring-[#F3A433] transition-all text-sm backdrop-blur-sm"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-[#F3A433]" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onOpenCoach}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#F3A433]/10 border border-[#F3A433]/30 text-[#F3A433] hover:bg-[#F3A433]/20 transition-all md:hidden font-gaming font-bold uppercase text-xs"
        >
          <Bot className="w-4 h-4" />
          <span>AI Coach</span>
        </button>
        <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/50 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#F3A433] rounded-full border border-black animate-pulse shadow-[0_0_8px_rgba(243,164,51,0.8)]"></span>
        </button>
        
        <div className="relative">
          <div 
            className="w-9 h-9 rounded-lg border border-[#F3A433]/30 p-0.5 bg-zinc-900 flex items-center justify-center cursor-pointer hover:border-[#F3A433] transition-colors overflow-hidden"
            onClick={() => setShowMenu(!showMenu)}
          >
            <img src={user?.avatar || 'https://picsum.photos/seed/user1/100'} alt="Avatar" className="w-full h-full object-cover rounded" />
          </div>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl p-1 z-50">
              <div className="px-4 py-2 border-b border-zinc-800">
                <p className="text-xs font-bold text-white truncate">{user?.name}</p>
                <p className="text-[10px] text-zinc-500 truncate">{user?.email}</p>
              </div>
              <button 
                onClick={() => {
                  logout();
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Déconnexion</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
