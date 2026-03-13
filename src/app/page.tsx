'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, MoonIcon, ChatIcon, DocumentIcon, ChartIcon, SparklesIcon, CheckIcon, ArrowRightIcon, MenuIcon, CloseIcon, HeartIcon, BriefcaseIcon, CalendarIcon } from '@/components/ui/Icons';
import { plans, testimonials } from '@/data/mockData';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-secondary-900 overflow-x-hidden">
      {/* Stars Background */}
      <div className="fixed inset-0 stars-bg opacity-30 pointer-events-none" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary-900/80 backdrop-blur-md border-b border-secondary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <StarIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">AstroIA</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-secondary-300 hover:text-white transition-colors">Recursos</a>
              <a href="#pricing" className="text-secondary-300 hover:text-white transition-colors">Planos</a>
              <a href="#testimonials" className="text-secondary-300 hover:text-white transition-colors">Depoimentos</a>
              <Link href="/login">
                <Button variant="ghost" size="sm">Entrar</Button>
              </Link>
              <Link href="/registro">
                <Button variant="primary" size="sm">Começar Grátis</Button>
              </Link>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-secondary-800 border-t border-secondary-700 px-4 py-4 space-y-4">
            <a href="#features" className="block text-secondary-300 hover:text-white transition-colors">Recursos</a>
            <a href="#pricing" className="block text-secondary-300 hover:text-white transition-colors">Planos</a>
            <a href="#testimonials" className="block text-secondary-300 hover:text-white transition-colors">Depoimentos</a>
            <Link href="/login" className="block">
              <Button variant="ghost" fullWidth>Entrar</Button>
            </Link>
            <Link href="/registro" className="block">
              <Button variant="primary" fullWidth>Começar Grátis</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <SparklesIcon className="w-4 h-4 text-accent" />
                <span className="text-sm text-primary-300">Astrologia + Inteligência Artificial</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Descubra seu <span className="gradient-text">Mapa Astral</span> com o Poder da IA
              </h1>
              <p className="text-lg text-secondary-300 mb-8 max-w-xl mx-auto lg:mx-0">
                Análises astrológicas personalizadas, previsões detalhadas e um astrólogo IA disponível 24h para responder suas dúvidas sobre amor, carreira e propósito de vida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/registro">
                  <Button variant="primary" size="lg">
                    Criar Meu Mapa Grátis
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button variant="outline" size="lg">Ver Recursos</Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start text-sm text-secondary-400">
                <div className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-accent" />
                  <span>Mapa astral gratuito</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-accent" />
                  <span>Chat com IA ilimitado</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-3xl" />
                <Image
                  src="https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?w=600&h=600&fit=crop"
                  alt="Astrologia e Estrelas"
                  fill
                  className="object-cover rounded-3xl"
                  priority
                />
                {/* Floating Cards */}
                <div className="absolute -left-4 top-1/4 card p-4 animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <MoonIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Lua em Leão</p>
                      <p className="text-secondary-400 text-sm">Casa 9</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-4 bottom-1/4 card p-4 animate-pulse" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent to-accent-400 flex items-center justify-center">
                      <StarIcon className="w-5 h-5 text-secondary-900" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Sol em Peixes</p>
                      <p className="text-secondary-400 text-sm">Casa 4</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-secondary-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Recursos <span className="gradient-text">Poderosos</span>
            </h2>
            <p className="text-secondary-300 max-w-2xl mx-auto">
              Uma plataforma completa de astrologia com tecnologia de ponta para você entender seu destino.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ChartIcon,
                title: 'Mapa Astral Completo',
                description: 'Gere seu mapa astral com todos os planetas, casas e aspectos em segundos.',
              },
              {
                icon: ChatIcon,
                title: 'Chat com Astrólogo IA',
                description: 'Converse com nossa IA especializada em astrologia 24h por dia, 7 dias por semana.',
              },
              {
                icon: DocumentIcon,
                title: 'Relatórios Detalhados',
                description: 'Relatórios personalizados sobre personalidade, amor, carreira e previsões.',
              },
              {
                icon: CalendarIcon,
                title: 'Trânsitos e Previsões',
                description: 'Acompanhe os trânsitos planetários e receba previsões diárias e mensais.',
              },
              {
                icon: HeartIcon,
                title: 'Compatibilidade',
                description: 'Descubra a compatibilidade astrológica com parceiros, amigos e colegas.',
              },
              {
                icon: BriefcaseIcon,
                title: 'Vocação e Carreira',
                description: 'Entenda seus talentos naturais e o melhor caminho para sua carreira.',
              },
            ].map((feature, index) => (
              <div key={index} className="card-glow p-6 hover:scale-105 transition-transform">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-secondary-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Como <span className="gradient-text">Funciona</span>
            </h2>
            <p className="text-secondary-300 max-w-2xl mx-auto">
              Em apenas 3 passos você terá acesso ao seu mapa astral e análises personalizadas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Insira seus Dados',
                description: 'Informe sua data, hora e local de nascimento para calcularmos seu mapa astral.',
              },
              {
                step: '02',
                title: 'Receba seu Mapa',
                description: 'Em segundos, geramos seu mapa astral completo com todos os planetas e casas.',
              },
              {
                step: '03',
                title: 'Explore e Converse',
                description: 'Acesse relatórios, previsões e converse com a IA para entender seu destino.',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent text-white text-2xl font-bold mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-secondary-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-secondary-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Planos e <span className="gradient-text">Preços</span>
            </h2>
            <p className="text-secondary-300 max-w-2xl mx-auto">
              Escolha o plano ideal para sua jornada astrológica.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`card p-8 ${plan.popular ? 'ring-2 ring-primary relative' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-medium">
                    Mais Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">
                    {plan.price === 0 ? 'Grátis' : `R$${plan.price.toFixed(2).replace('.', ',')}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-secondary-400">/{plan.interval === 'monthly' ? 'mês' : 'ano'}</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-secondary-300">
                      <CheckIcon className="w-5 h-5 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/registro">
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    fullWidth
                  >
                    {plan.price === 0 ? 'Começar Grátis' : 'Assinar Agora'}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              O que Dizem nossos <span className="gradient-text">Usuários</span>
            </h2>
            <p className="text-secondary-300 max-w-2xl mx-auto">
              Milhares de pessoas já descobriram seu potencial através da AstroIA.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-accent" />
                  ))}
                </div>
                <p className="text-secondary-300 mb-6">&quot;{testimonial.text}&quot;</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-secondary-400 text-sm">{testimonial.sign}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="card-glow p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Pronto para Descobrir seu Destino?
              </h2>
              <p className="text-secondary-300 mb-8 max-w-xl mx-auto">
                Crie sua conta gratuita e receba seu mapa astral completo em segundos. Sem cartão de crédito.
              </p>
              <Link href="/registro">
                <Button variant="accent" size="lg">
                  <SparklesIcon className="w-5 h-5" />
                  Criar Minha Conta Grátis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-800/50 border-t border-secondary-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <StarIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">AstroIA</span>
              </Link>
              <p className="text-secondary-400 text-sm">
                Astrologia personalizada com inteligência artificial para transformar sua vida.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Recursos</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Mapa Astral</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Chat com IA</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Relatórios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Previsões</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-700 pt-8 text-center text-secondary-400 text-sm">
            <p>&copy; 2026 AstroIA. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
