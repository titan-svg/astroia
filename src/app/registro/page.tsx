'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, UserIcon, EmailIcon, LockIcon, CalendarIcon, ClockIcon } from '@/components/ui/Icons';

export default function RegistroPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    birthDate: '',
    birthTime: '',
    birthCity: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-secondary-900 flex items-center justify-center px-4 py-12 relative">
      {/* Stars Background */}
      <div className="fixed inset-0 stars-bg opacity-30 pointer-events-none" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
            <StarIcon className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-bold gradient-text">AstroIA</span>
        </Link>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
            step >= 1 ? 'bg-gradient-to-r from-primary to-accent text-white' : 'bg-secondary-700 text-secondary-400'
          }`}>
            1
          </div>
          <div className={`w-20 h-1 rounded-full ${step >= 2 ? 'bg-gradient-to-r from-primary to-accent' : 'bg-secondary-700'}`} />
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
            step >= 2 ? 'bg-gradient-to-r from-primary to-accent text-white' : 'bg-secondary-700 text-secondary-400'
          }`}>
            2
          </div>
        </div>

        {/* Registration Card */}
        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">
              {step === 1 ? 'Crie sua Conta' : 'Dados de Nascimento'}
            </h1>
            <p className="text-secondary-400">
              {step === 1
                ? 'Comece sua jornada astrológica gratuitamente'
                : 'Precisamos desses dados para calcular seu mapa astral'
              }
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 ? (
              <>
                <div>
                  <label className="block text-secondary-300 text-sm font-medium mb-2">Nome Completo</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-500" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      className="input-field pl-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-secondary-300 text-sm font-medium mb-2">Email</label>
                  <div className="relative">
                    <EmailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-500" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      className="input-field pl-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-secondary-300 text-sm font-medium mb-2">Senha</label>
                  <div className="relative">
                    <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-500" />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Mínimo 8 caracteres"
                      className="input-field pl-12"
                      required
                      minLength={8}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-secondary-300 text-sm font-medium mb-2">Data de Nascimento</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-500" />
                    <input
                      type="date"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      className="input-field pl-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-secondary-300 text-sm font-medium mb-2">Hora de Nascimento</label>
                  <div className="relative">
                    <ClockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-500" />
                    <input
                      type="time"
                      name="birthTime"
                      value={formData.birthTime}
                      onChange={handleChange}
                      className="input-field pl-12"
                      required
                    />
                  </div>
                  <p className="text-secondary-500 text-xs mt-1">Se não souber a hora exata, use 12:00</p>
                </div>

                <div>
                  <label className="block text-secondary-300 text-sm font-medium mb-2">Cidade de Nascimento</label>
                  <input
                    type="text"
                    name="birthCity"
                    value={formData.birthCity}
                    onChange={handleChange}
                    placeholder="Ex: São Paulo, SP"
                    className="input-field"
                    required
                  />
                </div>
              </>
            )}

            <Button type="submit" variant="primary" fullWidth size="lg">
              {step === 1 ? 'Continuar' : 'Criar Meu Mapa Astral'}
            </Button>

            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-secondary-400 hover:text-white transition-colors text-sm"
              >
                Voltar para dados pessoais
              </button>
            )}
          </form>

          {step === 1 && (
            <div className="mt-6 text-center text-secondary-400 text-sm">
              <span>Já tem uma conta? </span>
              <Link href="/login" className="text-primary hover:text-primary-400 transition-colors font-medium">
                Entrar
              </Link>
            </div>
          )}
        </div>

        <p className="text-center text-secondary-500 text-xs mt-6">
          Ao criar uma conta, você concorda com nossos Termos de Uso e Política de Privacidade.
        </p>
      </div>
    </div>
  );
}
