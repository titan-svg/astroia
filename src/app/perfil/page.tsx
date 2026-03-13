'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, HomeIcon, ChartIcon, DocumentIcon, ChatIcon, CalendarIcon, UserIcon, LogoutIcon, EmailIcon, CalendarIcon as BirthIcon, ClockIcon, CreditCardIcon, CheckIcon } from '@/components/ui/Icons';
import { currentUser, plans } from '@/data/mockData';

export default function PerfilPage() {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    birthDate: currentUser.birthDate,
    birthTime: currentUser.birthTime,
    birthCity: currentUser.birthCity,
  });

  const currentPlan = plans.find(p => p.id === currentUser.plan);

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
            { id: 'previsoes', label: 'Previsões', icon: CalendarIcon, href: '/previsoes' },
            { id: 'perfil', label: 'Meu Perfil', icon: UserIcon, href: '/perfil', active: true },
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
              <h1 className="text-2xl font-bold text-white">Meu Perfil</h1>
              <p className="text-secondary-400">Gerencie suas informações e assinatura</p>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Profile Header */}
          <div className="card-glow p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-4xl font-bold text-white">
                {currentUser.name.charAt(0)}
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-white">{currentUser.name}</h2>
                <p className="text-secondary-400">{currentUser.email}</p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-3">
                  <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                    Sol em {currentUser.sunSign}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                    Lua em {currentUser.moonSign}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary-700 text-secondary-300 text-sm font-medium">
                    Asc. {currentUser.ascendant}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Personal Info */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Informações Pessoais</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? 'Cancelar' : 'Editar'}
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-secondary-400 text-sm mb-2">Nome Completo</label>
                  {editing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-3 bg-secondary-800 rounded-xl">
                      <UserIcon className="w-5 h-5 text-secondary-500" />
                      <span className="text-white">{formData.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-secondary-400 text-sm mb-2">Email</label>
                  <div className="flex items-center gap-3 p-3 bg-secondary-800 rounded-xl">
                    <EmailIcon className="w-5 h-5 text-secondary-500" />
                    <span className="text-white">{formData.email}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-secondary-400 text-sm mb-2">Data de Nascimento</label>
                    <div className="flex items-center gap-3 p-3 bg-secondary-800 rounded-xl">
                      <BirthIcon className="w-5 h-5 text-secondary-500" />
                      <span className="text-white">{new Date(formData.birthDate).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-secondary-400 text-sm mb-2">Hora de Nascimento</label>
                    <div className="flex items-center gap-3 p-3 bg-secondary-800 rounded-xl">
                      <ClockIcon className="w-5 h-5 text-secondary-500" />
                      <span className="text-white">{formData.birthTime}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-secondary-400 text-sm mb-2">Cidade de Nascimento</label>
                  <div className="flex items-center gap-3 p-3 bg-secondary-800 rounded-xl">
                    <HomeIcon className="w-5 h-5 text-secondary-500" />
                    <span className="text-white">{formData.birthCity}</span>
                  </div>
                </div>

                {editing && (
                  <Button variant="primary" fullWidth onClick={() => setEditing(false)}>
                    Salvar Alterações
                  </Button>
                )}
              </div>
            </div>

            {/* Subscription */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Sua Assinatura</h3>
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-medium">
                  {currentPlan?.name}
                </span>
              </div>

              <div className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/30 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white font-semibold text-lg">{currentPlan?.name}</p>
                    <p className="text-secondary-400 text-sm">
                      {currentPlan?.price === 0 ? 'Gratuito' : `R$${currentPlan?.price.toFixed(2).replace('.', ',')}/${currentPlan?.interval === 'monthly' ? 'mês' : 'ano'}`}
                    </p>
                  </div>
                  <CreditCardIcon className="w-8 h-8 text-primary" />
                </div>
                <ul className="space-y-2">
                  {currentPlan?.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-secondary-300 text-sm">
                      <CheckIcon className="w-4 h-4 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {currentUser.plan !== 'unlimited' && (
                <div className="space-y-3">
                  <p className="text-secondary-400 text-sm">Quer mais recursos? Faça upgrade do seu plano:</p>
                  {plans.filter(p => p.id !== 'free' && p.id !== currentUser.plan).map((plan) => (
                    <div key={plan.id} className="p-4 bg-secondary-800 rounded-xl border border-secondary-700">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">{plan.name}</p>
                          <p className="text-accent text-sm">
                            R${plan.price.toFixed(2).replace('.', ',')}/{plan.interval === 'monthly' ? 'mês' : 'ano'}
                          </p>
                        </div>
                        <Button variant="accent" size="sm">
                          Upgrade
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-secondary-700">
                <p className="text-secondary-400 text-sm mb-3">Membro desde {new Date(currentUser.createdAt).toLocaleDateString('pt-BR')}</p>
                <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                  Cancelar Assinatura
                </Button>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="card p-6 border-red-500/30">
            <h3 className="text-lg font-semibold text-white mb-4">Zona de Perigo</h3>
            <p className="text-secondary-400 text-sm mb-4">
              Ações irreversíveis que afetam sua conta permanentemente.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/50">
                Excluir Meus Dados
              </Button>
              <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/50">
                Encerrar Conta
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
