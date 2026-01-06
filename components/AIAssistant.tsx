
import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Zap, Trophy, Target } from 'lucide-react';
import { getGeminiCoachResponse } from '../services/gemini';
import { Message } from '../types';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Yo! I'm your XaytiXX AI Coach. Need tips to rank up or aim like a pro? Ask away! 🎮🔥",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getGeminiCoachResponse(input);
    const aiMsg: Message = { role: 'assistant', content: responseText, timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const quickPrompts = [
    { text: 'Improve my aim', icon: Target },
    { text: 'Current meta', icon: Zap },
    { text: 'Rank up tips', icon: Trophy },
  ];

  return (
    <div className="flex flex-col h-full bg-zinc-950/95 shadow-2xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F3A433] flex items-center justify-center neon-border-orange">
            <Bot className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="font-gaming font-bold text-lg leading-none">AI Pro Coach</h2>
            <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Online • Ready to Carry</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
          <X className="w-5 h-5 text-zinc-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-[#F3A433] text-black font-semibold rounded-tr-none shadow-[0_0_15px_rgba(243,164,51,0.2)]' 
                  : 'bg-zinc-800 text-zinc-100 rounded-tl-none border border-zinc-700 shadow-lg'
              }`}
            >
              {msg.content}
              <div className={`text-[9px] mt-1 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 text-zinc-400 px-4 py-3 rounded-2xl rounded-tl-none animate-pulse flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
        <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
          {quickPrompts.map(prompt => (
            <button
              key={prompt.text}
              onClick={() => setInput(prompt.text)}
              className="flex items-center gap-2 flex-shrink-0 px-3 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-semibold hover:border-[#F3A433] transition-all text-zinc-300"
            >
              <prompt.icon className="w-3.5 h-3.5" />
              {prompt.text}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#F3A433]/50 transition-all text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-[#F3A433] rounded-xl hover:bg-[#E29322] disabled:opacity-50 transition-all shadow-lg shadow-[#F3A433]/20"
          >
            <Send className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
