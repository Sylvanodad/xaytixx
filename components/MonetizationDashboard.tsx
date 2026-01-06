
import React from 'react';
import { Trophy, Users, DollarSign, ArrowUpRight, Lock, CheckCircle, TrendingUp, Wallet } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const MonetizationDashboard: React.FC = () => {
  const { user, updateFollowers } = useAuth();
  
  const threshold = 10000;
  const progress = Math.min((user?.followersCount || 0) / threshold * 100, 100);
  const isEligible = (user?.followersCount || 0) >= threshold;

  return (
    <div className="h-full w-full p-6 md:p-10 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-gaming font-bold text-white uppercase tracking-tighter">
              Xayti<span className="text-[#F3A433] neon-glow-orange">Partner</span>
            </h2>
            <p className="text-zinc-400 font-medium uppercase text-xs tracking-[0.2em] mt-2">Programme de monétisation créateur</p>
          </div>
          {isEligible && (
            <div className="flex items-center gap-2 bg-[#F3A433]/20 border border-[#F3A433]/40 px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4 text-[#F3A433]" />
              <span className="text-sm font-bold text-[#F3A433] uppercase">Monétisation Activée</span>
            </div>
          )}
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/10 rounded-2xl">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <div>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Abonnés Actuels</p>
              <p className="text-3xl font-gaming font-bold text-white mt-1">{user?.followersCount.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-[#F3A433]/10 rounded-2xl">
                <Wallet className="w-6 h-6 text-[#F3A433]" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#F3A433] transition-colors" />
            </div>
            <div>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Solde X-Coins</p>
              <p className="text-3xl font-gaming font-bold text-white mt-1">
                {isEligible ? `${user?.balance.toFixed(2)}€` : 'Bloqué'}
              </p>
            </div>
            {!isEligible && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Lock className="w-6 h-6 text-zinc-400" />
              </div>
            )}
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/10 rounded-2xl">
                <Trophy className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Rang Créateur</p>
              <p className="text-3xl font-gaming font-bold text-white mt-1">{isEligible ? 'Elite' : 'Recrue'}</p>
            </div>
          </div>
        </div>

        {/* Eligibility Progress */}
        <div className="bg-zinc-900/30 border border-white/5 p-8 rounded-3xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#F3A433]" />
              Progression vers la monétisation
            </h3>
            <span className="text-sm font-bold text-zinc-400 uppercase">Objectif: 10,000</span>
          </div>

          <div className="relative h-4 w-full bg-zinc-800 rounded-full overflow-hidden mb-4">
            <div 
              className="absolute h-full bg-gradient-to-r from-[#F3A433] to-[#FFD700] transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px] animate-shimmer"></div>
            </div>
          </div>

          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-500">
            <span>{user?.followersCount.toLocaleString()} Abonnés</span>
            <span>{Math.round(progress)}% Complété</span>
          </div>

          {!isEligible ? (
            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
              <p className="text-sm text-blue-200">
                Il vous manque encore <span className="text-white font-bold">{(threshold - (user?.followersCount || 0)).toLocaleString()}</span> abonnés pour débloquer les revenus publicitaires et les cadeaux virtuels.
              </p>
              <button 
                onClick={() => updateFollowers(50)}
                className="mt-4 px-6 py-2 bg-blue-500 text-white text-xs font-bold rounded-lg hover:bg-blue-600 transition-colors uppercase"
              >
                Gagner +50 abonnés (Démo)
              </button>
            </div>
          ) : (
            <div className="mt-8 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Vous êtes maintenant éligible !</p>
                <p className="text-xs text-green-300">Vos vues génèrent désormais des X-Coins échangeables contre de l'argent réel.</p>
              </div>
            </div>
          )}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-6 rounded-3xl border transition-all ${isEligible ? 'bg-zinc-900/50 border-[#F3A433]/30' : 'bg-zinc-900/10 border-white/5 opacity-50'}`}>
            <h4 className="text-white font-bold mb-2">Partage des Revenus</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">Gagnez jusqu'à 0.80€ pour 1,000 vues qualifiées sur vos clips originaux.</p>
          </div>
          <div className={`p-6 rounded-3xl border transition-all ${isEligible ? 'bg-zinc-900/50 border-[#F3A433]/30' : 'bg-zinc-900/10 border-white/5 opacity-50'}`}>
            <h4 className="text-white font-bold mb-2">Cadeaux de Stream</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">Activez la réception de lootboxes virtuelles envoyées par vos fans lors de vos lives.</p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 0 0; }
          100% { background-position: 40px 0; }
        }
        .animate-shimmer {
          animation: shimmer 2s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MonetizationDashboard;
