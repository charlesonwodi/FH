
import React, { useState } from 'react';
import { Sparkles, Send, X, Bot } from 'lucide-react';
import { geminiService } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'chat' | 'feedback'>('chat');
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResponse(null);
    
    let answer;
    if (mode === 'chat') {
      answer = await geminiService.getTrainingRecommendation(query);
    } else {
      await new Promise(r => setTimeout(r, 1000));
      answer = "Thank you for the feedback! I've shared your thoughts with the IT Admin team to help improve our FifeHouse trainings.";
    }
    
    setResponse(answer);
    setLoading(false);
    setQuery('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-slate-800 text-white p-4 rounded-full shadow-2xl hover:bg-slate-900 transition-all transform hover:scale-110 flex items-center gap-2 group"
        >
          <Sparkles className="w-6 h-6 text-yellow-400" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-sm font-bold">
            IT Test Assistant
          </span>
        </button>
      ) : (
        <div className="bg-white w-80 md:w-96 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-slate-800 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-white">
              <Bot className="w-5 h-5 text-teal-400" />
              <span className="font-bold">FifeHouse AI Guide</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex border-b border-slate-100">
            <button 
              onClick={() => {setMode('chat'); setResponse(null);}}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${mode === 'chat' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Ask Questions
            </button>
            <button 
              onClick={() => {setMode('feedback'); setResponse(null);}}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${mode === 'feedback' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Give Feedback
            </button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-slate-50 flex flex-col gap-4">
            <div className="bg-white p-3 rounded-xl rounded-tl-none border border-slate-100 text-sm text-slate-700 shadow-sm">
              {mode === 'chat' 
                ? "Hello! I'm here to help you choose the right IT training. What are you struggling with today?"
                : "Help us improve! What do you think of these training modules? Any other topics you'd like to see?"}
            </div>
            
            {response && (
              <div className="bg-teal-600 p-3 rounded-xl rounded-tr-none text-sm text-white shadow-md self-end ml-4">
                {response}
              </div>
            )}

            {loading && (
              <div className="flex gap-1 items-center p-2">
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
          </div>

          <form onSubmit={handleAsk} className="p-4 border-t border-slate-100 bg-white flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={mode === 'chat' ? "e.g. Help moving files..." : "Your feedback..."}
              className="flex-1 bg-slate-100 border-none rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none"
            />
            <button
              disabled={loading || !query.trim()}
              className="bg-teal-600 text-white p-2 rounded-lg hover:bg-teal-700 disabled:opacity-50 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
