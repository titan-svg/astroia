'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, HomeIcon, ChartIcon, DocumentIcon, ChatIcon, CalendarIcon, UserIcon, LogoutIcon, CheckIcon, LockIcon, DownloadIcon } from '@/components/ui/Icons';
import { reports } from '@/data/mockData';

export default function RelatoriosPage() {
  const formatPrice = (price: number) => {
    if (price === 0) return 'Grátis';
    return `R$${price.toFixed(2).replace('.', ',')}`;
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
            { id: 'mapa', label: 'Mapa Astral', icon: ChartIcon, href: '/mapa-astral' },
            { id: 'relatorios', label: 'Relatórios', icon: DocumentIcon, href: '/relatorios', active: true },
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
              <h1 className="text-2xl font-bold text-white">Relatórios</h1>
              <p className="text-secondary-400">Análises detalhadas do seu mapa astral</p>
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Purchased Reports */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <CheckIcon className="w-5 h-5 text-accent" />
              Seus Relatórios
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.filter(r => r.isPurchased).map((report) => (
                <div key={report.id} className="card-glow p-6 hover:scale-105 transition-transform">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <DocumentIcon className="w-7 h-7 text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
                      Disponível
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{report.title}</h3>
                  <p className="text-secondary-400 text-sm mb-4 line-clamp-2">{report.description}</p>
                  <div className="flex items-center justify-between text-sm text-secondary-500 mb-4">
                    <span>{report.pages} páginas</span>
                    <span>{report.createdAt && new Date(report.createdAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="primary" fullWidth size="sm">
                      Ler Relatório
                    </Button>
                    <Button variant="outline" size="sm">
                      <DownloadIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Reports */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <DocumentIcon className="w-5 h-5 text-primary" />
              Relatórios Disponíveis
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.filter(r => !r.isPurchased).map((report) => (
                <div key={report.id} className="card p-6 relative overflow-hidden">
                  {!report.isIncludedInPlan && (
                    <div className="absolute top-4 right-4">
                      <LockIcon className="w-5 h-5 text-secondary-500" />
                    </div>
                  )}
                  <div className="w-14 h-14 rounded-xl bg-secondary-700 flex items-center justify-center mb-4">
                    <DocumentIcon className="w-7 h-7 text-secondary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{report.title}</h3>
                  <p className="text-secondary-400 text-sm mb-4 line-clamp-2">{report.description}</p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-secondary-500">{report.pages} páginas</span>
                    {report.isIncludedInPlan ? (
                      <span className="text-accent font-medium">Incluso no plano</span>
                    ) : (
                      <span className="text-white font-semibold">{formatPrice(report.price)}</span>
                    )}
                  </div>
                  <Button
                    variant={report.isIncludedInPlan ? 'primary' : 'accent'}
                    fullWidth
                    size="sm"
                  >
                    {report.isIncludedInPlan ? 'Gerar Relatório' : 'Comprar Relatório'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
