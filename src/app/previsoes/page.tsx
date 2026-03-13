'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, HomeIcon, ChartIcon, DocumentIcon, ChatIcon, CalendarIcon, UserIcon, LogoutIcon, TrendingUpIcon, HeartIcon, BriefcaseIcon, SparklesIcon } from '@/components/ui/Icons';
import { currentTransits, currentUser } from '@/data/mockData';

export default function PrevisoesPage() {
  const dailyPredictions = [
    {
      area: 'Amor',
      icon: HeartIcon,
      color: 'from-pink-500 to-rose-500',
      prediction: 'Dia favorável para conversas importantes com seu parceiro. Vênus forma um aspecto harmonioso com seu Sol natal.',
      score: 4,
    },
    {
      area: 'Carreira',
      icon: BriefcaseIcon,
      color: 'from-blue-500 to-cyan-500',
      prediction: 'Bom momento para apresentar ideias. Mercúrio está ativo na sua Casa 10, favorecendo comunicação profissional.',
      score: 3,
    },
    {
      area: 'Energia',
      icon: SparklesIcon,
      color: 'from-primary to-accent',
      prediction: 'Lua transitando pela sua Casa 6 pede atenção à saúde. Descanse bem e mantenha uma alimentação equilibrada.',
      score: 3,
    },
  ];

  const weeklyHighlights = [
    { day: 'Seg', date: '11', energy: 'alta', color: 'bg-accent' },
    { day: 'Ter', date: '12', energy: 'media', color: 'bg-primary' },
    { day: 'Qua', date: '13', energy: 'alta', color: 'bg-accent' },
    { day: 'Qui', date: '14', energy: 'baixa', color: 'bg-secondary-500' },
    { day: 'Sex', date: '15', energy: 'alta', color: 'bg-accent' },
    { day: 'Sáb', date: '16', energy: 'media', color: 'bg-primary' },
    { day: 'Dom', date: '17', energy: 'media', color: 'bg-primary' },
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
            { id: 'chat', label: 'Chat com IA', icon: ChatIcon, href: '/chat' },
            { id: 'previsoes', label: 'Previsões', icon: CalendarIcon, href: '/previsoes', active: true },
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
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-secondary-900/80 backdrop-blur-md border-b border-secondary-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Previsões</h1>
              <p className="text-secondary-400">Trânsitos e previsões personalizadas para {currentUser.sunSign}</p>
            </div>
            <div className="text-right">
              <p className="text-white font-medium">Março 2026</p>
              <p className="text-secondary-400 text-sm">Semana 11-17</p>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Weekly Overview */}
          <div className="card-glow p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Energia da Semana</h2>
            <div className="grid grid-cols-7 gap-3">
              {weeklyHighlights.map((day) => (
                <div key={day.day} className="text-center">
                  <p className="text-secondary-400 text-sm mb-2">{day.day}</p>
                  <div className={`w-12 h-12 mx-auto rounded-xl ${day.color} flex items-center justify-center text-white font-bold mb-2`}>
                    {day.date}
                  </div>
                  <p className={`text-xs capitalize ${
                    day.energy === 'alta' ? 'text-accent' :
                    day.energy === 'media' ? 'text-primary' :
                    'text-secondary-500'
                  }`}>
                    {day.energy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Predictions */}
          <div className="grid md:grid-cols-3 gap-6">
            {dailyPredictions.map((pred) => (
              <div key={pred.area} className="card p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${pred.color} flex items-center justify-center`}>
                    <pred.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{pred.area}</h3>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${i < pred.score ? 'bg-accent' : 'bg-secondary-600'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-secondary-300 text-sm">{pred.prediction}</p>
              </div>
            ))}
          </div>

          {/* Active Transits */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <TrendingUpIcon className="w-5 h-5 text-primary" />
                Trânsitos Ativos
              </h2>
            </div>
            <div className="space-y-4">
              {currentTransits.map((transit) => (
                <div key={transit.id} className="p-5 bg-secondary-800/50 rounded-xl border border-secondary-700">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-semibold">
                        {transit.planet} {transit.aspect} {transit.natalPlanet}
                      </h3>
                      <p className="text-primary text-sm">{transit.area}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      transit.intensity === 'high' ? 'bg-accent/20 text-accent' :
                      transit.intensity === 'medium' ? 'bg-primary/20 text-primary' :
                      'bg-secondary-600 text-secondary-300'
                    }`}>
                      {transit.intensity === 'high' ? 'Intenso' : transit.intensity === 'medium' ? 'Moderado' : 'Leve'}
                    </span>
                  </div>
                  <p className="text-secondary-300 text-sm mb-3">{transit.description}</p>
                  <div className="flex items-center justify-between text-xs text-secondary-500">
                    <span>Início: {new Date(transit.startDate).toLocaleDateString('pt-BR')}</span>
                    <span>Fim: {new Date(transit.endDate).toLocaleDateString('pt-BR')}</span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-3 h-1 bg-secondary-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        transit.intensity === 'high' ? 'bg-accent' :
                        transit.intensity === 'medium' ? 'bg-primary' :
                        'bg-secondary-500'
                      }`}
                      style={{
                        width: `${Math.min(
                          ((Date.now() - new Date(transit.startDate).getTime()) /
                            (new Date(transit.endDate).getTime() - new Date(transit.startDate).getTime())) *
                            100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Report CTA */}
          <div className="card-glow p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 pointer-events-none" />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Relatório Mensal Completo</h3>
                <p className="text-secondary-400">Receba previsões detalhadas para todas as áreas da sua vida em março 2026.</p>
              </div>
              <Link href="/relatorios">
                <Button variant="accent" size="lg">
                  Gerar Relatório
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
