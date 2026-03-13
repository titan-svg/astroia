'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { StarIcon, EmailIcon, LockIcon, EyeIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-secondary-900 flex items-center justify-center px-4 relative">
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

        {/* Login Card */}
        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Bem-vindo de Volta</h1>
            <p className="text-secondary-400">Entre para acessar sua jornada astrológica</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-secondary-300 text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <EmailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-12 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-500 hover:text-white transition-colors"
                >
                  <EyeIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-secondary-600 bg-secondary-800 text-primary focus:ring-primary" />
                <span className="text-secondary-400">Lembrar de mim</span>
              </label>
              <a href="#" className="text-primary hover:text-primary-400 transition-colors">Esqueci a senha</a>
            </div>

            <Button type="submit" variant="primary" fullWidth size="lg">
              Entrar
            </Button>
          </form>

          <div className="mt-6 text-center text-secondary-400 text-sm">
            <span>Não tem uma conta? </span>
            <Link href="/registro" className="text-primary hover:text-primary-400 transition-colors font-medium">
              Criar conta grátis
            </Link>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 card p-4 bg-accent/10 border-accent/30">
          <p className="text-accent text-sm font-medium text-center mb-2">Credenciais Demo</p>
          <p className="text-secondary-300 text-sm text-center">
            Email: demo@astroia.com | Senha: demo123
          </p>
        </div>
      </div>
    </div>
  );
}
