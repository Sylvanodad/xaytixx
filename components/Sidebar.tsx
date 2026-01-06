
import React from 'react';
import { Home, Compass, Radio, User, Users, Trophy, Settings, DollarSign } from 'lucide-react';
import { AppView } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  activeView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
  const { user } = useAuth();
  const menuItems = [
    { icon: Home, label: 'For You', value: AppView.FEED },
    { icon: Compass, label: 'Discover', value: AppView.DISCOVER },
    { icon: Radio, label: 'LIVE', value: AppView.LIVE },
    { icon: Users, label: 'Following', value: AppView.PROFILE },
    { icon: DollarSign, label: 'Earnings', value: AppView.MONETIZATION },
  ];

  const suggestedAccounts = [
    { name: 'Shroud', followers: '10.2M', img: 'https://picsum.photos/seed/shroud/100' },
    { name: 'Ninja', followers: '18.5M', img: 'https://picsum.photos/seed/ninja2/100' },
    { name: 'Pokimane', followers: '9.3M', img: 'https://picsum.photos/seed/poki/100' },
    { name: 'Asmongold', followers: '3.4M', img: 'https://picsum.photos/seed/asmon/100' },
  ];

  return (
    <div className="flex flex-col h-full p-4 overflow-y-auto custom-scrollbar">
      {/* Current User Profile Section */}
      <div className="mb-6 px-4 py-4 bg-[#F3A433]/5 border border-[#F3A433]/10 rounded-2xl flex items-center gap-3">
        <div className="relative">
          <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-xl border border-[#F3A433]/30" />
          {user?.isMonetized && (
            <div className="absolute -top-1 -right-1 bg-[#F3A433] rounded-full p-0.5 border border-black shadow-[0_0_5px_rgba(243,164,51,0.5)]">
              <DollarSign className="w-2.5 h-2.5 text-black stroke-[3]" />
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-white truncate">@{user?.name}</p>
          <div className="flex flex-col">
            <p className="text-[9px] text-[#F3A433] font-gaming uppercase tracking-wider">Rang: {user?.isMonetized ? 'Partenaire' : 'Diamant'}</p>
            <p className="text-[8px] text-zinc-500 uppercase font-bold">{user?.followersCount.toLocaleString()} Abonnés</p>
          </div>
        </div>
      </div>

      <nav className="space-y-1 mb-8">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setView(item.value)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-semibold ${
              activeView === item.value 
                ? 'bg-[#F3A433]/10 text-[#F3A433] neon-glow-orange border-l-2 border-[#F3A433]' 
                : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeView === item.value ? 'text-[#F3A433]' : ''}`} />
            <span className="text-lg font-gaming">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mb-8">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-4 mb-4">Suggested Gamers</h3>
        <div className="space-y-4">
          {suggestedAccounts.map((account) => (
            <div key={account.name} className="flex items-center gap-3 px-4 group cursor-pointer">
              <div className="relative">
                <img src={account.img} alt={account.name} className="w-10 h-10 rounded-full border border-zinc-800" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate group-hover:text-[#F3A433] transition-colors">{account.name}</p>
                <p className="text-xs text-zinc-500 truncate">{account.followers} followers</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-zinc-800">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all font-semibold">
          <Trophy className="w-5 h-5" />
          <span className="font-gaming">Tournaments</span>
        </button>
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-all font-semibold">
          <Settings className="w-5 h-5" />
          <span className="font-gaming">Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
