export type PokemonTheme = 'fire' | 'grass' | 'water' | 'dragon';

export type ArtStyle = 'official' | 'home' | 'dream' | 'showdown' | 'gen5';

export type FlameMood = 'normal' | 'battle' | 'weak' | 'rain';

export type PokemonType = '火' | '飛行' | '龍' | '草' | '毒' | '水';

export interface PokemonAbility {
  name: string;
  desc: string;
}

export interface PokemonLore {
  ver: string;
  text: string;
}

export interface PokemonEntry {
  key: string;
  no: string;
  name: string;
  jp: string;
  en: string;
  types: PokemonType[];
  theme: PokemonTheme;
  height: string;
  weight: string;
  gender: string;
  category: string;
  artId: number;
  hasDream: boolean;
  hasClassic: boolean;
  abilities: PokemonAbility[];
  lores: PokemonLore[];
  stats: [number, number, number, number, number, number];
}

export type TradeCategory = 'charmander-line' | 'chase-2026' | 'user-post';

export interface UsTradeListing {
  id: string;
  cat: TradeCategory[];
  source: string;
  name: string;
  set: string;
  condition: string;
  usd: number;
  psa10Usd: number;
  psaLabel: string;
  trend: string;
  trendUp: boolean;
  history: number[];
  img: string;
}

export type CartMode = 'buy' | 'swap';

export interface TradeCartItem extends UsTradeListing {
  mode: CartMode;
}

export type HotTcgCategory = 'm7' | '30th' | 'charizard' | 'pocket';

export type TcgCardTheme = 'fire' | 'steel' | 'rgb' | 'electric' | 'psychic';

export interface HotTcgCard {
  id: string;
  cat: HotTcgCategory[];
  theme: TcgCardTheme;
  rarity: string;
  hp: string;
  name: string;
  set: string;
  move: string;
  art: string;
  priceTag: string;
  note: string;
}

export interface TaiwanEvent {
  id: string;
  type: 'online' | 'offline';
  status: 'live' | 'soon';
  statusText: string;
  title: string;
  timeTW: string;
  desc: string;
  loc: string;
  img: string;
}

export interface ModalDetailData {
  era: string;
  title: string;
  desc: string;
  img: string;
  pixel?: boolean;
  listing?: UsTradeListing;
}
