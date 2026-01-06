
import React from 'react';
import Logo from './Logo';
import { useAuth } from '../contexts/AuthContext';
import { LogIn } from 'lucide-react';

const LoginScreen: React.FC = () => {
  const { login, isLoading } = useAuth();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] overflow-hidden">
      {/* Background Elements */}
      <div className="cyber-grid opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F3A433]/5 to-black pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center max-w-md w-full px-8 py-12 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(243,164,51,0.15)]">
        <Logo className="h-16 md:h-20 mb-6 filter drop-shadow-[0_0_15px_rgba(243,164,51,0.6)]" />
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-gaming font-bold tracking-tighter uppercase text-white mb-2">
            XAYTI<span className="text-[#F3A433] neon-glow-orange">XX</span>
          </h1>
          <p className="text-zinc-400 text-sm font-medium tracking-wide uppercase">Elite Gamer Community</p>
        </div>

        <button
          onClick={login}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-4 bg-white hover:bg-zinc-200 text-black font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          {isLoading ? (
            <div className="w-6 h-6 border-4 border-black/20 border-t-black rounded-full animate-spin"></div>
          ) : (
            <>
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>Se connecter avec Google</span>
            </>
          )}
        </button>

        <p className="mt-8 text-[10px] text-zinc-500 text-center uppercase font-bold tracking-widest leading-relaxed px-4">
          En vous connectant, vous acceptez les conditions de combat et la charte d'honneur de XaytiXX.
        </p>

        <div className="absolute bottom-4 text-[10px] text-[#F3A433]/40 font-gaming uppercase tracking-[0.2em]">
          Version 1.0.42 - Build Stable
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
