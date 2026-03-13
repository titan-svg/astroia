// User data
export interface User {
  id: string;
  name: string;
  email: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
  sunSign: string;
  moonSign: string;
  ascendant: string;
  plan: 'free' | 'premium' | 'unlimited';
  createdAt: string;
}

export const currentUser: User = {
  id: '1',
  name: 'Marina Silva',
  email: 'marina@email.com',
  birthDate: '1992-03-15',
  birthTime: '14:30',
  birthCity: 'São Paulo, SP',
  sunSign: 'Peixes',
  moonSign: 'Leão',
  ascendant: 'Escorpião',
  plan: 'premium',
  createdAt: '2025-12-01',
};

// Birth Chart data
export interface PlanetPosition {
  planet: string;
  sign: string;
  degree: number;
  house: number;
}

export interface BirthChart {
  id: string;
  userId: string;
  planets: PlanetPosition[];
  houses: { house: number; sign: string }[];
  aspects: { planet1: string; aspect: string; planet2: string; orb: number }[];
}

export const birthChart: BirthChart = {
  id: '1',
  userId: '1',
  planets: [
    { planet: 'Sol', sign: 'Peixes', degree: 24, house: 4 },
    { planet: 'Lua', sign: 'Leão', degree: 12, house: 9 },
    { planet: 'Mercúrio', sign: 'Aquário', degree: 28, house: 3 },
    { planet: 'Vênus', sign: 'Áries', degree: 5, house: 5 },
    { planet: 'Marte', sign: 'Capricórnio', degree: 18, house: 2 },
    { planet: 'Júpiter', sign: 'Virgem', degree: 7, house: 10 },
    { planet: 'Saturno', sign: 'Aquário', degree: 15, house: 3 },
    { planet: 'Urano', sign: 'Capricórnio', degree: 12, house: 2 },
    { planet: 'Netuno', sign: 'Capricórnio', degree: 17, house: 2 },
    { planet: 'Plutão', sign: 'Escorpião', degree: 21, house: 12 },
  ],
  houses: [
    { house: 1, sign: 'Escorpião' },
    { house: 2, sign: 'Sagitário' },
    { house: 3, sign: 'Capricórnio' },
    { house: 4, sign: 'Aquário' },
    { house: 5, sign: 'Peixes' },
    { house: 6, sign: 'Áries' },
    { house: 7, sign: 'Touro' },
    { house: 8, sign: 'Gêmeos' },
    { house: 9, sign: 'Câncer' },
    { house: 10, sign: 'Leão' },
    { house: 11, sign: 'Virgem' },
    { house: 12, sign: 'Libra' },
  ],
  aspects: [
    { planet1: 'Sol', aspect: 'Trígono', planet2: 'Lua', orb: 2.3 },
    { planet1: 'Lua', aspect: 'Quadratura', planet2: 'Marte', orb: 1.5 },
    { planet1: 'Vênus', aspect: 'Conjunção', planet2: 'Mercúrio', orb: 3.2 },
    { planet1: 'Marte', aspect: 'Sextil', planet2: 'Saturno', orb: 0.8 },
    { planet1: 'Júpiter', aspect: 'Oposição', planet2: 'Netuno', orb: 4.1 },
  ],
};

// Reports
export interface Report {
  id: string;
  title: string;
  type: 'personality' | 'love' | 'career' | 'yearly' | 'compatibility' | 'transit';
  description: string;
  price: number;
  isPurchased: boolean;
  isIncludedInPlan: boolean;
  content?: string;
  createdAt?: string;
  pages: number;
}

export const reports: Report[] = [
  {
    id: '1',
    title: 'Análise de Personalidade Completa',
    type: 'personality',
    description: 'Descubra os traços mais profundos da sua personalidade baseados no seu mapa astral completo.',
    price: 0,
    isPurchased: true,
    isIncludedInPlan: true,
    pages: 25,
    createdAt: '2026-01-05',
    content: 'Com o Sol em Peixes na Casa 4, você possui uma conexão profunda com suas raízes e família...',
  },
  {
    id: '2',
    title: 'Relatório de Amor e Relacionamentos',
    type: 'love',
    description: 'Entenda suas tendências amorosas, compatibilidades e como melhorar seus relacionamentos.',
    price: 49.90,
    isPurchased: true,
    isIncludedInPlan: true,
    pages: 18,
    createdAt: '2026-01-10',
    content: 'Vênus em Áries na Casa 5 indica uma natureza apaixonada e direta nos relacionamentos...',
  },
  {
    id: '3',
    title: 'Carreira e Propósito de Vida',
    type: 'career',
    description: 'Descubra suas vocações, talentos profissionais e o melhor caminho para sua carreira.',
    price: 49.90,
    isPurchased: false,
    isIncludedInPlan: true,
    pages: 20,
  },
  {
    id: '4',
    title: 'Previsões 2026',
    type: 'yearly',
    description: 'Um guia completo dos trânsitos astrológicos e previsões para o ano de 2026.',
    price: 79.90,
    isPurchased: false,
    isIncludedInPlan: false,
    pages: 35,
  },
  {
    id: '5',
    title: 'Compatibilidade Amorosa',
    type: 'compatibility',
    description: 'Análise detalhada da compatibilidade entre dois mapas astrais.',
    price: 69.90,
    isPurchased: false,
    isIncludedInPlan: false,
    pages: 22,
  },
  {
    id: '6',
    title: 'Trânsitos do Mês - Março 2026',
    type: 'transit',
    description: 'Previsões detalhadas e conselhos para o mês atual baseados nos trânsitos planetários.',
    price: 29.90,
    isPurchased: true,
    isIncludedInPlan: true,
    pages: 12,
    createdAt: '2026-03-01',
    content: 'Março de 2026 traz Saturno transitando pela sua Casa 5, indicando um período de...',
  },
];

// Chat messages
export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export const chatHistory: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    content: 'Olá! Gostaria de saber mais sobre minha vida amorosa para este ano.',
    timestamp: '10:30',
  },
  {
    id: '2',
    role: 'ai',
    content: 'Olá, Marina! Analisando seu mapa astral, vejo que Vênus em Áries na Casa 5 indica uma natureza apaixonada e direta nos relacionamentos. Para 2026, com Júpiter transitando pela sua Casa 7, há excelentes indicações para encontros significativos e aprofundamento de relacionamentos existentes. Este é um ano favorável para compromissos sérios.',
    timestamp: '10:31',
  },
  {
    id: '3',
    role: 'user',
    content: 'E sobre minha carreira? Estou pensando em mudar de emprego.',
    timestamp: '10:35',
  },
  {
    id: '4',
    role: 'ai',
    content: 'Com Marte em Capricórnio na Casa 2 e Júpiter em Virgem na Casa 10, você tem uma excelente combinação para sucesso profissional. Saturno está transitando por áreas que pedem responsabilidade e estrutura. O segundo semestre de 2026 será especialmente favorável para mudanças de carreira, quando Júpiter formar aspectos positivos com seu Sol natal.',
    timestamp: '10:36',
  },
];

// Predictions/Transits
export interface Transit {
  id: string;
  planet: string;
  transitSign: string;
  natalPlanet: string;
  aspect: string;
  startDate: string;
  endDate: string;
  area: string;
  description: string;
  intensity: 'low' | 'medium' | 'high';
}

export const currentTransits: Transit[] = [
  {
    id: '1',
    planet: 'Júpiter',
    transitSign: 'Gêmeos',
    natalPlanet: 'Sol',
    aspect: 'Quadratura',
    startDate: '2026-03-01',
    endDate: '2026-03-25',
    area: 'Expansão pessoal',
    description: 'Período de crescimento que pode trazer excessos. Cuidado com promessas demais.',
    intensity: 'medium',
  },
  {
    id: '2',
    planet: 'Saturno',
    transitSign: 'Peixes',
    natalPlanet: 'Sol',
    aspect: 'Conjunção',
    startDate: '2026-02-15',
    endDate: '2026-04-10',
    area: 'Responsabilidade',
    description: 'Momento de maturidade e definições importantes. Assuma suas responsabilidades.',
    intensity: 'high',
  },
  {
    id: '3',
    planet: 'Vênus',
    transitSign: 'Áries',
    natalPlanet: 'Vênus',
    aspect: 'Retorno',
    startDate: '2026-03-10',
    endDate: '2026-03-18',
    area: 'Amor',
    description: 'Seu retorno de Vênus! Momento especial para amor, beleza e autoestima.',
    intensity: 'high',
  },
  {
    id: '4',
    planet: 'Mercúrio',
    transitSign: 'Peixes',
    natalPlanet: 'Mercúrio',
    aspect: 'Sextil',
    startDate: '2026-03-05',
    endDate: '2026-03-15',
    area: 'Comunicação',
    description: 'Excelente período para estudos, conversas importantes e negociações.',
    intensity: 'low',
  },
];

// Subscription Plans
export interface Plan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  popular?: boolean;
}

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Gratuito',
    price: 0,
    interval: 'monthly',
    features: [
      'Mapa astral básico',
      'Sol, Lua e Ascendente',
      '1 pergunta ao chat/mês',
      'Trânsitos do dia',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 29.90,
    interval: 'monthly',
    popular: true,
    features: [
      'Mapa astral completo',
      'Todos os planetas e casas',
      'Chat ilimitado com IA',
      'Trânsitos semanais',
      '3 relatórios inclusos/mês',
      'Previsões mensais',
    ],
  },
  {
    id: 'unlimited',
    name: 'Ilimitado',
    price: 199.90,
    interval: 'yearly',
    features: [
      'Tudo do Premium',
      'Todos os relatórios inclusos',
      'Compatibilidade ilimitada',
      'Previsões anuais completas',
      'Suporte prioritário',
      'Novos recursos em primeira mão',
    ],
  },
];

// Zodiac signs
export const zodiacSigns = [
  { name: 'Áries', symbol: '♈', element: 'Fogo', dates: '21/03 - 19/04' },
  { name: 'Touro', symbol: '♉', element: 'Terra', dates: '20/04 - 20/05' },
  { name: 'Gêmeos', symbol: '♊', element: 'Ar', dates: '21/05 - 20/06' },
  { name: 'Câncer', symbol: '♋', element: 'Água', dates: '21/06 - 22/07' },
  { name: 'Leão', symbol: '♌', element: 'Fogo', dates: '23/07 - 22/08' },
  { name: 'Virgem', symbol: '♍', element: 'Terra', dates: '23/08 - 22/09' },
  { name: 'Libra', symbol: '♎', element: 'Ar', dates: '23/09 - 22/10' },
  { name: 'Escorpião', symbol: '♏', element: 'Água', dates: '23/10 - 21/11' },
  { name: 'Sagitário', symbol: '♐', element: 'Fogo', dates: '22/11 - 21/12' },
  { name: 'Capricórnio', symbol: '♑', element: 'Terra', dates: '22/12 - 19/01' },
  { name: 'Aquário', symbol: '♒', element: 'Ar', dates: '20/01 - 18/02' },
  { name: 'Peixes', symbol: '♓', element: 'Água', dates: '19/02 - 20/03' },
];

// Testimonials
export interface Testimonial {
  id: string;
  name: string;
  sign: string;
  text: string;
  rating: number;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carla Mendes',
    sign: 'Leão',
    text: 'A precisão das análises me impressionou! O chat com a IA parece conversar com um astrólogo de verdade. Recomendo demais!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    name: 'Ricardo Santos',
    sign: 'Escorpião',
    text: 'Os relatórios são incrivelmente detalhados. Me ajudou a entender padrões na minha vida que eu nunca tinha percebido.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    name: 'Juliana Costa',
    sign: 'Aquário',
    text: 'Uso diariamente para consultar os trânsitos. A interface é linda e intuitiva. Melhor investimento que fiz!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
];
