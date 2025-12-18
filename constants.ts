
import { Task, AppConfig, NFTItem, Puzzle } from './types';

export const DEFAULT_LOGO_URL = "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=2069&auto=format&fit=crop"; 

export const INITIAL_CONFIG: AppConfig = {
  appName: "LAZY TOKEN",
  logoUrl: DEFAULT_LOGO_URL,
  coinName: "$LAZY"
};

export const INITIAL_PUZZLE: Puzzle = {
  question: "I have keys but no locks. I have a space but no room. You can enter, but never leave. What am I?",
  answer: "keyboard",
  reward: 20000,
  hint: "Related to computers"
};

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Join Telegram Channel', reward: 5000, url: 'https://t.me/lazytoken', isCompleted: false },
  { id: '2', title: 'Follow us on X (Twitter)', reward: 2500, url: 'https://x.com/lazytoken', isCompleted: false },
  { id: '3', title: 'Subscribe YouTube', reward: 10000, url: 'https://youtube.com', isCompleted: false }
];

// Fix: Exporting SHOP_NFTS as expected by pages/ShopTab.tsx
export const SHOP_NFTS: NFTItem[] = [
  {
    id: 'nft-1',
    name: 'Lazy Sloth King',
    description: 'The ultimate ruler of laziness. Boosts mining speed by 2x.',
    price: 50,
    currency: 'TON',
    imageUrl: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=1974&auto=format&fit=crop',
    benefit: '2x Multiplier'
  },
  {
    id: 'nft-2',
    name: 'Cyber Sloth',
    description: 'A sloth from the year 2077. Increases energy recovery.',
    price: 100,
    currency: 'USDT',
    imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=2066&auto=format&fit=crop',
    benefit: 'Fast Recovery'
  },
  {
    id: 'nft-3',
    name: 'Lazy Space Explorer',
    description: 'A pioneer of the LazyVerse. Unlocks exclusive features.',
    price: 0.5,
    currency: 'ETH',
    imageUrl: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=1974&auto=format&fit=crop',
    benefit: 'Airdrop Priority'
  }
];

export const TRANSLATIONS = {
  en: {
    game: "Earn",
    tasks: "Tasks",
    roadmap: "Roadmap",
    friends: "Frens",
    shop: "Shop",
    puzzles: "Daily Combo",
    admin: "Admin",
    solveRiddle: "Riddle Solver",
    riddleDesc: "Solve today's riddle for massive rewards!",
    answerPlaceholder: "Your answer...",
    checkAnswer: "Verify",
    wrongAnswer: "Wrong! Try again.",
    loadingPuzzle: "Loading...",
    puzzleReward: "Bonus",
    solvedCount: "Solved",
    airdropTasks: "Airdrop Quests",
    completeTasksDesc: "Finish tasks to qualify for the $LAZY airdrop",
    tapToVerify: "Complete to claim",
    noTasks: "All caught up!",
    presale: "Token Presale",
    featuredItems: "Limited NFTs",
    connectWallet: "Connect Wallet",
    tokenSale: "Buy $LAZY",
    nftMarket: "NFT Assets",
    purchaseCalc: "Calculator",
    payAmount: "You pay",
    getEstimated: "You receive",
    buyNow: "Confirm Purchase",
    connectFirst: "Connect Wallet",
    inviteFriends: "Invite Frens",
    inviteDesc: "Bring your frens and earn $LAZY together!",
    inviteFriendReward: "New Referral",
    premiumFriendReward: "Telegram Premium",
    referralLink: "Your Invite Link",
    copied: "Link Copied!",
    inviteBtn: "Send Invite",
    adminZone: "Developer Zone",
    adminDesc: "Restricted Access",
    password: "PIN",
    login: "Enter",
    appData: "Global Settings",
    gameName: "Game Title",
    coinName: "Token Symbol",
    addTask: "Add Task",
    roadmapTitle: "Lazy Roadmap",
    roadmapDesc: "Our path to $1.00 per token",
    q1: "Phase 1",
    q2: "Phase 2",
    q3: "Phase 3",
    q4: "Phase 4",
    jan: "Jan 2027",
    taskCompletedAlert: "Reward Claimed!",
    purchaseSuccess: "Purchase Successful!",
    nftPurchaseSuccess: "NFT Collected!",
    // Fix: Adding missing translation keys used in AdminTab.tsx
    marketing: "Marketing",
    addNewTask: "Add New Task",
    taskTitle: "Title of Task",
    videoMaker: "AI Video Generator",
    videoDesc: "Generate high-quality marketing clips with Gemini",
    generateNow: "Generate Clip"
  }
};
