'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, HomeIcon, ChartIcon, DocumentIcon, ChatIcon, CalendarIcon, UserIcon, LogoutIcon, SendIcon, SparklesIcon } from '@/components/ui/Icons';
import { chatHistory, currentUser } from '@/data/mockData';

export default function ChatPage() {
  const [messages, setMessages] = useState(chatHistory);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: String(messages.length + 1),
      role: 'user' as const,
      content: input,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: String(messages.length + 2),
        role: 'ai' as const,
        content: `Analisando seu mapa astral com Sol em ${currentUser.sunSign} e Lua em ${currentUser.moonSign}, posso dizer que essa é uma questão muito relevante para você neste momento. Os trânsitos atuais indicam um período de reflexão e crescimento pessoal. Gostaria de explorar mais algum aspecto específico?`,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const suggestions = [
    'Como está minha vida amorosa este mês?',
    'Qual a melhor época para mudar de emprego?',
    'O que meu ascendente diz sobre mim?',
    'Como aproveitar melhor os trânsitos atuais?',
  ];

  return (
    <div className="min-h-screen bg-secondary-900">
      {/* Stars Background */}
      <div className="fixed inset-0 stars-bg opacity-20 pointer-events-none" />

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-secondary-800/50 backdrop-blur-sm border-r border-secondary-700 hidden lg:block z-40">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <StarIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">AstroIA</span>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, href: '/dashboard' },
            { id: 'mapa', label: 'Mapa Astral', icon: ChartIcon, href: '/mapa-astral' },
            { id: 'relatorios', label: 'Relatórios', icon: DocumentIcon, href: '/relatorios' },
            { id: 'chat', label: 'Chat com IA', icon: ChatIcon, href: '/chat', active: true },
            { id: 'previsoes', label: 'Previsões', icon: CalendarIcon, href: '/previsoes' },
            { id: 'perfil', label: 'Meu Perfil', icon: UserIcon, href: '/perfil' },
          ].map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                item.active
                  ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-white border border-primary/30'
                  : 'text-secondary-400 hover:text-white hover:bg-secondary-700/50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-700">
          <Link href="/login">
            <Button variant="ghost" fullWidth size="sm">
              <LogoutIcon className="w-4 h-4" />
              Sair
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-secondary-900/80 backdrop-blur-md border-b border-secondary-700 px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Astrólogo IA</h1>
              <p className="text-secondary-400 text-sm">Especializado no seu mapa astral</p>
            </div>
          </div>
        </header>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center mx-auto mb-6">
                <SparklesIcon className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Olá, {currentUser.name.split(' ')[0]}!</h2>
              <p className="text-secondary-400 max-w-md mx-auto mb-8">
                Sou seu astrólogo pessoal alimentado por IA. Posso responder suas dúvidas sobre amor, carreira, saúde e muito mais, tudo baseado no seu mapa astral.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(suggestion)}
                    className="px-4 py-2 rounded-full bg-secondary-800 border border-secondary-700 text-secondary-300 hover:border-primary hover:text-white transition-colors text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'ai' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`max-w-2xl ${message.role === 'ai' ? '' : 'order-1'}`}>
                <div className={`flex items-end gap-3 ${message.role === 'ai' ? '' : 'flex-row-reverse'}`}>
                  {message.role === 'ai' && (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <SparklesIcon className="w-5 h-5 text-white" />
                    </div>
                  )}
                  <div className={`rounded-2xl px-5 py-3 ${
                    message.role === 'ai'
                      ? 'bg-secondary-800 border border-secondary-700 text-white'
                      : 'bg-gradient-to-r from-primary to-primary-600 text-white'
                  }`}>
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
                <p className={`text-xs text-secondary-500 mt-2 ${message.role === 'ai' ? 'ml-13' : 'text-right'}`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-end gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center flex-shrink-0">
                <SparklesIcon className="w-5 h-5 text-white" />
              </div>
              <div className="bg-secondary-800 border border-secondary-700 rounded-2xl px-5 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="sticky bottom-0 bg-secondary-900/80 backdrop-blur-md border-t border-secondary-700 p-4">
          <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre amor, carreira, saúde..."
              className="flex-1 input-field"
            />
            <Button type="submit" variant="primary" disabled={!input.trim()}>
              <SendIcon className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-center text-secondary-500 text-xs mt-3">
            As respostas são baseadas no seu mapa astral e interpretações astrológicas tradicionais.
          </p>
        </div>
      </main>
    </div>
  );
}
