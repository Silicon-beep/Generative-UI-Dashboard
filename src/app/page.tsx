'use client';

import { useState } from 'react';
import { useUIState, useActions } from 'ai/rsc';
import type { AI } from './actions';
import { Send, Sparkles, MapPin, ListTodo, Calculator } from 'lucide-react';

export default function Page() {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useUIState<typeof AI>();
  const { submitUserMessage } = useActions<typeof AI>();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    setIsLoading(true);

    // Add user message to UI state immediately
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: Date.now().toString(),
        role: 'user',
        display: (
          <div className="flex justify-end mb-4">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-md shadow-lg">
              {inputValue}
            </div>
          </div>
        ),
      },
    ]);

    const value = inputValue;
    setInputValue('');

    // Submit to server action
    const response = await submitUserMessage(value);
    setMessages((currentMessages) => [...currentMessages, response]);
    setIsLoading(false);
  };

  const suggestions = [
    { icon: MapPin, text: 'Plan a trip to Tokyo', color: 'text-rose-500' },
    { icon: ListTodo, text: 'Create a workout routine', color: 'text-blue-500' },
    { icon: Calculator, text: 'Help me budget for a new laptop', color: 'text-emerald-500' },
  ];

  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="glass sticky top-0 z-10 border-b border-white/20 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-semibold text-white text-lg">Personal Intelligence</h1>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6 pb-32">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 shadow-xl">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              What can I help you with?
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-md">
              I can generate interactive dashboards, plan trips, create checklists, and more.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(suggestion.text)}
                  className="glass flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-slate-700 hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
                >
                  <suggestion.icon className={`w-4 h-4 ${suggestion.color}`} />
                  {suggestion.text}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div key={message.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {message.display}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-3 text-white/80">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span className="text-sm">Generating your dashboard...</span>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 p-4 glass border-t border-white/20">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe what you want to accomplish..."
            disabled={isLoading}
            className="w-full px-5 py-4 pr-14 rounded-2xl border-0 bg-white shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-slate-800 placeholder:text-slate-400 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-2 p-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 shadow-lg"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
        <p className="text-center text-white/50 text-xs mt-3">
          Powered by Gemini 2.5 Flash • Generative UI Dashboard
        </p>
      </div>
    </main>
  );
}
