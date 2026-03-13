'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, HomeIcon, ChartIcon, DocumentIcon, ChatIcon, CalendarIcon, UserIcon, LogoutIcon, MoonIcon, SunIcon, TrendingUpIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { currentUser, birthChart, reports, currentTransits } from '@/data/mockData';

export default function DashboardPage() {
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
            { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, href: '/dashboard', active: true },
            { id: 'mapa', label: 'Mapa Astral', icon: ChartIcon, href: '/mapa-astral' },
            { id: 'relatorios', label: 'Relatórios', icon: DocumentIcon, href: '/relatorios' },
            { id: 'chat', label: 'Chat com IA', icon: ChatIcon, href: '/chat' },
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
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-secondary-900/80 backdrop-blur-md border-b border-secondary-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Olá, {currentUser.name.split(' ')[0]}!</h1>
              <p className="text-secondary-400">Sua jornada astrológica continua</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30 text-sm font-medium">
                Plano {currentUser.plan.charAt(0).toUpperCase() + currentUser.plan.slice(1)}
              </span>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card-glow p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-secondary-400 text-sm">Seu Signo Solar</span>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-accent to-accent-400 flex items-center justify-center">
                  <SunIcon className="w-5 h-5 text-secondary-900" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{currentUser.sunSign}</p>
              <p className="text-secondary-400 text-sm mt-1">Casa 4 - {birthChart.planets[0].degree}°</p>
            </div>

            <div className="card-glow p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-secondary-400 text-sm">Sua Lua</span>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-primary-400 flex items-center justify-center">
                  <MoonIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{currentUser.moonSign}</p>
              <p className="text-secondary-400 text-sm mt-1">Casa 9 - {birthChart.planets[1].degree}°</p>
            </div>

            <div className="card-glow p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-secondary-400 text-sm">Ascendente</span>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <TrendingUpIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{currentUser.ascendant}</p>
              <p className="text-secondary-400 text-sm mt-1">Casa 1 - Personalidade</p>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Current Transits */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Trânsitos Ativos</h2>
                <Link href="/previsoes" className="text-primary hover:text-primary-400 text-sm flex items-center gap-1">
                  Ver todos <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {currentTransits.slice(0, 3).map((transit) => (
                  <div key={transit.id} className="flex items-start gap-4 p-4 bg-secondary-800/50 rounded-xl border border-secondary-700">
                    <div className={`w-3 h-3 rounded-full mt-1.5 ${
                      transit.intensity === 'high' ? 'bg-accent' :
                      transit.intensity === 'medium' ? 'bg-primary' :
                      'bg-secondary-500'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-white font-medium">{transit.planet} {transit.aspect} {transit.natalPlanet}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          transit.intensity === 'high' ? 'bg-accent/20 text-accent' :
                          transit.intensity === 'medium' ? 'bg-primary/20 text-primary' :
                          'bg-secondary-600 text-secondary-300'
                        }`}>
                          {transit.intensity === 'high' ? 'Intenso' : transit.intensity === 'medium' ? 'Moderado' : 'Leve'}
                        </span>
                      </div>
                      <p className="text-secondary-400 text-sm">{transit.description}</p>
                      <p className="text-secondary-500 text-xs mt-2">
                        {new Date(transit.startDate).toLocaleDateString('pt-BR')} - {new Date(transit.endDate).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Reports */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Seus Relatórios</h2>
                <Link href="/relatorios" className="text-primary hover:text-primary-400 text-sm flex items-center gap-1">
                  Ver todos <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {reports.filter(r => r.isPurchased).slice(0, 3).map((report) => (
                  <Link
                    key={report.id}
                    href={`/relatorios/${report.id}`}
                    className="flex items-center gap-4 p-4 bg-secondary-800/50 rounded-xl border border-secondary-700 hover:border-primary/50 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <DocumentIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{report.title}</p>
                      <p className="text-secondary-400 text-sm">{report.pages} páginas</p>
                    </div>
                    <ArrowRightIcon className="w-5 h-5 text-secondary-500" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Chat CTA */}
          <div className="card-glow p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 pointer-events-none" />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <ChatIcon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">Converse com o Astrólogo IA</h3>
                  <p className="text-secondary-400">Tire suas dúvidas sobre amor, carreira e propósito de vida</p>
                </div>
              </div>
              <Link href="/chat">
                <Button variant="primary" size="lg">
                  Iniciar Conversa
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
