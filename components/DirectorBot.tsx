import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, Loader2 } from 'lucide-react';
import { getDirectorAdvice } from '../services/geminiService';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const DirectorBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'user', text: "I need a high-impact shot for a futuristic perfume brand. The vibe is 'liquid gold'." },
    { role: 'bot', text: "**SCENE DIRECTION:**\nClose-up macro shot. Slow-motion liquid physics. Warm, golden hour lighting hitting the liquid to create subsurface scattering. The bottle should emerge from the liquid.\n\n**PROMPT:**\n/imagine prompt: extreme close-up of a crystal perfume bottle rising from a pool of molten liquid gold, ripples, cinematic lighting, ray tracing, 8k resolution, photorealistic, luxury commercial style --ar 16:9 --stylize 1000" },
    { role: 'bot', text: "See how I broke that down? I can do this for any industry. Try me." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await getDirectorAdvice(userMsg.text);

    setMessages(prev => [...prev, { role: 'bot', text: responseText }]);
    setLoading(false);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-black via-slate-950 to-black">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row gap-12 items-center max-w-6xl mx-auto">
          
          {/* Text Side */}
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-electric-500/50 text-electric-400 text-xs font-display tracking-widest uppercase bg-electric-500/10">
              <Sparkles size={14} />
              <span>Included Free</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              The VIZCLUB <br/>
              <span className="text-electric-500 text-glow">Director AI.</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Your 24/7 Creative Director. Stuck on a prompt? Need a script? Need lighting advice? 
              This custom-trained bot gives you the exact answers to get Hollywood results.
            </p>
            <p className="text-sm text-gray-500 uppercase tracking-widest line-through">
              Sold Separately for $97
            </p>
            <p className="text-xl text-white font-bold">Yours Free.</p>
          </div>

          {/* Bot Interface */}
          <div className="flex-1 w-full max-w-md">
             <div className="glass-card rounded-2xl border border-electric-500/30 overflow-hidden flex flex-col h-[500px] shadow-[0_0_40px_rgba(6,182,212,0.15)]">
               
               {/* Header */}
               <div className="bg-black/40 p-4 border-b border-white/10 flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-electric-500 flex items-center justify-center">
                    <Bot size={18} className="text-black" />
                 </div>
                 <div>
                   <h4 className="font-display font-bold text-white text-sm">Director Bot</h4>
                   <div className="flex items-center gap-1.5">
                     <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                     <span className="text-xs text-gray-400">Online</span>
                   </div>
                 </div>
               </div>

               {/* Messages */}
               <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === 'user' 
                          ? 'bg-electric-600 text-white rounded-tr-none' 
                          : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 p-3 rounded-lg rounded-tl-none border border-white/5 flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin text-electric-400" />
                        <span className="text-xs text-gray-400">Generating advice...</span>
                      </div>
                    </div>
                  )}
               </div>

               {/* Input */}
               <div className="p-4 bg-black/40 border-t border-white/10">
                 <div className="relative">
                   <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about lighting or business..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-electric-500 transition-colors"
                   />
                   <button 
                    onClick={handleSend}
                    disabled={loading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-electric-600 hover:bg-electric-500 text-white rounded-md transition-colors disabled:opacity-50"
                   >
                     <Send size={16} />
                   </button>
                 </div>
               </div>

             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DirectorBot;