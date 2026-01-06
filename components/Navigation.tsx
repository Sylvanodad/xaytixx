
import React from 'react';
import { Home, Compass, Plus, MessageCircle, User } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  activeView: AppView;
  setView: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeView, setView }) => {
  return (
    <nav className="flex items-center justify-around h-16 px-2">
      <button 
        onClick={() => setView(AppView.FEED)}
        className={`flex flex-col items-center justify-center flex-1 h-full gap-1 ${activeView === AppView.FEED ? 'text-white' : 'text-zinc-500'}`}
      >
        <Home className="w-6 h-6" />
        <span className="text-[10px] font-bold">Home</span>
      </button>

      <button 
        onClick={() => setView(AppView.DISCOVER)}
        className={`flex flex-col items-center justify-center flex-1 h-full gap-1 ${activeView === AppView.DISCOVER ? 'text-white' : 'text-zinc-500'}`}
      >
        <Compass className="w-6 h-6" />
        <span className="text-[10px] font-bold">Discover</span>
      </button>

      <button 
        onClick={() => setView(AppView.CREATE)}
        className="flex items-center justify-center flex-1 h-full group"
      >
        <div className="relative flex items-center justify-center w-11 h-8 group-active:scale-90 transition-transform">
          <div className="absolute inset-0 bg-gradient-to-r from-[#F3A433] via-white to-[#A855F7] rounded-lg transform -skew-x-12 shadow-[0_0_15px_rgba(243,164,51,0.4)]"></div>
          <div className="absolute inset-[2px] bg-black rounded-md flex items-center justify-center">
            <Plus className="w-5 h-5 text-white" />
          </div>
        </div>
      </button>

      <button 
        className={`flex flex-col items-center justify-center flex-1 h-full gap-1 text-zinc-500`}
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-[10px] font-bold">Inbox</span>
      </button>

      <button 
        onClick={() => setView(AppView.PROFILE)}
        className={`flex flex-col items-center justify-center flex-1 h-full gap-1 ${activeView === AppView.PROFILE ? 'text-white' : 'text-zinc-500'}`}
      >
        <User className="w-6 h-6" />
        <span className="text-[10px] font-bold">Profile</span>
      </button>
    </nav>
  );
};

export default Navigation;
