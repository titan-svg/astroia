'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, HomeIcon, ChartIcon, DocumentIcon, ChatIcon, CalendarIcon, UserIcon, LogoutIcon, SunIcon, MoonIcon, PlanetIcon } from '@/components/ui/Icons';
import { currentUser, birthChart, zodiacSigns } from '@/data/mockData';

export default function MapaAstralPage() {
  const getSignSymbol = (signName: string) => {
    const sign = zodiacSigns.find(s => s.name === signName);
    return sign ? sign.symbol : '';
  };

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
            { id: 'mapa', label: 'Mapa Astral', icon: ChartIcon, href: '/mapa-astral', active: true },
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
              <h1 className="text-2xl font-bold text-white">Meu Mapa Astral</h1>
              <p className="text-secondary-400">Nascido em {new Date(currentUser.birthDate).toLocaleDateString('pt-BR')} às {currentUser.birthTime} em {currentUser.birthCity}</p>
            </div>
            <Button variant="outline" size="sm">
              Baixar PDF
            </Button>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Chart Visualization */}
          <div className="card-glow p-8">
            <div className="relative w-full max-w-lg mx-auto aspect-square">
              {/* Outer Circle */}
              <div className="absolute inset-0 border-2 border-primary/30 rounded-full" />
              {/* Middle Circle */}
              <div className="absolute inset-8 border-2 border-primary/20 rounded-full" />
              {/* Inner Circle */}
              <div className="absolute inset-16 border-2 border-primary/10 rounded-full" />
              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text">{currentUser.sunSign}</p>
                  <p className="text-secondary-400 text-sm">{getSignSymbol(currentUser.sunSign)}</p>
                </div>
              </div>
              {/* Planet Markers */}
              {birthChart.planets.slice(0, 5).map((planet, index) => {
                const angle = (index * 72 - 90) * (Math.PI / 180);
                const radius = 45;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return (
                  <div
                    key={planet.planet}
                    className="absolute w-12 h-12 rounded-full bg-secondary-800 border border-primary/50 flex items-center justify-center"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div className="text-center">
                      <p className="text-accent text-sm font-bold">{getSignSymbol(planet.sign)}</p>
                      <p className="text-secondary-400 text-xs">{planet.degree}°</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Planets Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {birthChart.planets.map((planet) => (
              <div key={planet.planet} className="card p-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    planet.planet === 'Sol' ? 'bg-gradient-to-r from-accent to-accent-400' :
                    planet.planet === 'Lua' ? 'bg-gradient-to-r from-primary to-primary-400' :
                    'bg-gradient-to-r from-secondary-600 to-secondary-500'
                  }`}>
                    {planet.planet === 'Sol' ? (
                      <SunIcon className="w-6 h-6 text-secondary-900" />
                    ) : planet.planet === 'Lua' ? (
                      <MoonIcon className="w-6 h-6 text-white" />
                    ) : (
                      <PlanetIcon className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{planet.planet}</p>
                    <p className="text-primary">{planet.sign} {getSignSymbol(planet.sign)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-secondary-400 text-sm">Casa {planet.house}</p>
                    <p className="text-secondary-500 text-sm">{planet.degree}°</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Houses */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Casas Astrológicas</h2>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
              {birthChart.houses.map((house) => (
                <div key={house.house} className="text-center p-4 bg-secondary-800/50 rounded-xl border border-secondary-700">
                  <p className="text-accent font-bold text-lg">Casa {house.house}</p>
                  <p className="text-white">{house.sign}</p>
                  <p className="text-2xl">{getSignSymbol(house.sign)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Aspects */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Aspectos Principais</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {birthChart.aspects.map((aspect, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-secondary-800/50 rounded-xl border border-secondary-700">
                  <div className={`w-3 h-3 rounded-full ${
                    aspect.aspect === 'Conjunção' ? 'bg-accent' :
                    aspect.aspect === 'Trígono' ? 'bg-green-500' :
                    aspect.aspect === 'Sextil' ? 'bg-blue-500' :
                    aspect.aspect === 'Quadratura' ? 'bg-red-500' :
                    'bg-orange-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-white font-medium">
                      {aspect.planet1} {aspect.aspect} {aspect.planet2}
                    </p>
                    <p className="text-secondary-400 text-sm">Orbe: {aspect.orb}°</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
