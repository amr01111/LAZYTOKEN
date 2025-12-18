
export type Language = 'en' | 'ar';

export interface Task {
  id: string;
  title: string;
  reward: number;
  url: string;
  isCompleted: boolean;
}

export interface Puzzle {
  question: string;
  answer: string;
  reward: number;
  hint?: string;
}

export interface AppConfig {
  appName: string;
  logoUrl: string;
  coinName: string;
}

export interface ShopItem {
  id: string;
  name: string;
  cost: number;
  amount: number;
  imageUrl?: string;
}

export interface NFTItem {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: 'TON' | 'USDT' | 'ETH';
  imageUrl: string;
  benefit: string;
}

export type TabView = 'game' | 'tasks' | 'shop' | 'friends' | 'admin' | 'roadmap' | 'puzzles';

export interface GameState {
  balance: number;
  energy: number;
  maxEnergy: number;
  energyRechargeRate: number;
  tasks: Task[];
  config: AppConfig;
  referralCount: number;
  language: Language;
  isMuted: boolean;
  currentPuzzle: Puzzle | null;
  puzzlesSolved: number;
}
