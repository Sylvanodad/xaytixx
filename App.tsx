
import React, { useState } from 'react';
import { AppView } from './types';
import Sidebar from './components/Sidebar';
import VideoFeed from './components/VideoFeed';
import AIAssistant from './components/AIAssistant';
import Navigation from './components/Navigation';
import TopHeader from './components/TopHeader';
import LoginScreen from './components/LoginScreen';
import CreatePost from './components/CreatePost';
import MonetizationDashboard from './components/MonetizationDashboard';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const MainAppContent: React.FC = () => {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [activeView, setActiveView] = useState<AppView>(AppView.FEED);
  const [isCoachOpen, setIsCoachOpen] = useState(false);

  if (isAuthLoading) {
    return (
      <div className="h-screen w-screen bg-[#050505] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#F3A433]/20 border-t-[#F3A433] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  const renderContent = () => {
    switch (activeView) {
      case AppView.FEED:
        return <VideoFeed />;
      case AppView.CREATE:
        return <CreatePost onClose={() => setActiveView(AppView.FEED)} />;
      case AppView.MONETIZATION:
        return <MonetizationDashboard />;
      case AppView.DISCOVER:
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-4 p-8 text-center bg-black/40 backdrop-blur-sm">
            <h2 className="text-4xl font-gaming font-bold text-[#F3A433] neon-glow-orange">Discover Games</h2>
            <p className="text-zinc-400 max-w-md">Trending challenges, new releases, and elite squads waiting for you.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl mt-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-[3/4] rounded-xl bg-zinc-900/50 border border-zinc-800/50 hover:border-[#F3A433] transition-all cursor-pointer overflow-hidden relative group backdrop-blur-md">
                  <img src={`https://picsum.photos/seed/game${i}/400/600`} alt="game" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-4">
                    <span className="font-gaming text-lg text-white">Zone #{i}</span>
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 rounded text-[10px] font-bold text-[#F3A433] border border-[#F3A433]/30">LIVE</div>
                </div>
              ))}
            </div>
          </div>
        );
      case AppView.COACH:
        return <AIAssistant isOpen={true} onClose={() => setActiveView(AppView.FEED)} />;
      default:
        return <VideoFeed />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-transparent text-zinc-50 overflow-hidden">
      {/* Top Header */}
      <TopHeader onOpenCoach={() => setIsCoachOpen(true)} />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-64 lg:w-72 border-r border-zinc-800/30 bg-black/20 backdrop-blur-xl">
          <Sidebar activeView={activeView} setView={setActiveView} />
        </div>

        {/* Main Feed Content */}
        <main className="flex-1 relative bg-transparent">
          {renderContent()}
        </main>

        {/* AI Coaching Sidebar */}
        <div className={`${isCoachOpen ? 'fixed inset-0 z-50' : 'hidden'} lg:relative lg:block lg:w-96 border-l border-zinc-800/30 bg-black/40 backdrop-blur-2xl transition-all duration-300`}>
          <AIAssistant isOpen={isCoachOpen} onClose={() => setIsCoachOpen(false)} />
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-zinc-800/30 bg-black/60 backdrop-blur-lg">
        <Navigation activeView={activeView} setView={setActiveView} />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
};

export default App;
