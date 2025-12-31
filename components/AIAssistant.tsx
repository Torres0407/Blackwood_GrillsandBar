
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from '../constants';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([
    { role: 'assistant', text: "Welcome to Blackwood. I am your concierge. How may I assist your experience today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const menuContext = JSON.stringify(MENU_ITEMS.map(i => ({ name: i.name, price: i.price, desc: i.desc })));
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => (m.role === 'user' ? m.text : m.text)), userMsg].join('\n'),
        config: {
          systemInstruction: `You are the luxury AI Concierge for "Blackwood Grills & Bar" in Ikeja, Lagos. 
          Be sophisticated, helpful, and exclusive in tone. 
          The menu includes: ${menuContext}. 
          Location: 14 Isaac John Street, Ikeja GRA. 
          Hours: Mon-Thu (12pm-11pm), Fri-Sun (12pm-2am). 
          Answer questions about the menu, bookings, and location. Keep responses concise and elegant.`,
        }
      });

      setMessages(prev => [...prev, { role: 'assistant', text: response.text || "I apologize, I am experiencing a brief moment of reflection. How else may I help?" }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', text: "My apologies, something went wrong with the connection. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90]">
      {/* FAB */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-primary text-white shadow-[0_0_30px_rgba(234,42,51,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
      >
        <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">
          {isOpen ? 'close' : 'smart_toy'}
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[500px] bg-background-dark border border-border-dark rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
          <div className="p-5 bg-surface-dark border-b border-border-dark flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">neurology</span>
            </div>
            <div>
              <h4 className="text-white font-black uppercase text-sm tracking-widest">Blackwood Concierge</h4>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">AI Online</span>
              </div>
            </div>
          </div>

          <div className="flex-grow overflow-y-auto p-5 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-surface-dark text-gray-200 border border-border-dark rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-surface-dark text-gray-400 p-3 rounded-2xl animate-pulse text-xs">
                  Concierge is thinking...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 bg-surface-darker border-t border-border-dark">
            <div className="relative flex items-center gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="w-full bg-background-dark border border-border-dark rounded-xl py-3 px-4 text-sm text-white focus:border-primary outline-none"
              />
              <button 
                onClick={handleSend}
                className="bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center active:scale-95 transition-all disabled:opacity-50"
                disabled={isTyping || !input.trim()}
              >
                <span className="material-symbols-outlined text-xl">send</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
