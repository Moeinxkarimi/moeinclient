export type PageRoute =
  | 'home'
  | 'store'
  | 'downloads'
  | 'tournaments'
  | 'leaderboard'
  | 'wheel'
  | 'support'
  | 'profile';

export interface InfoModalState {
  open: boolean;
  tag: string;
  title: string;
  body: string;
}

export interface CosmeticItem {
  id: string;
  name: string;
  searchKeywords: string;
  category: 'wings' | 'cloaks' | 'emotes' | 'accessories' | 'bundles';
  categoryLabel: string;
  rarity: string;
  rarityStyle: 'purple' | 'blue' | 'cyan';
  badgeTag?: string;
  price: number;
  shortDesc: string;
  fullDesc: string;
  image: string;
}

export interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  qty: number;
}

export interface TicketItem {
  id: string;
  subject: string;
  category: string;
  priority: string;
  ign: string;
  contact: string;
  status: 'جدید' | 'در حال بررسی' | 'پاسخ داده‌شده';
  timeAgo: string;
}

export interface LockerItem {
  id: string;
  name: string;
  meta: string;
  image: string;
  equipped: boolean;
}

export interface OrderItem {
  id: string;
  item: string;
  date: string;
  amount: string;
  status: string;
}
