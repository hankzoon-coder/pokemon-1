import { useEffect, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  INITIAL_US_TRADE_LISTINGS,
  POKEMON_DB,
  USD_TO_TWD,
} from './data/pokemonData';
import { GallerySection } from './components/GallerySection';
import { HotTcgSection } from './components/HotTcgSection';
import { CartModal, DetailModal } from './components/Modals';
import { PokedexHero } from './components/PokedexHero';
import { StatsAndEvolutionSection } from './components/StatsAndEvolutionSection';
import { TaiwanEventsSection } from './components/TaiwanEventsSection';
import { UsMarketSection } from './components/UsMarketSection';
import {
  CartMode,
  ModalDetailData,
  TradeCartItem,
  UsTradeListing,
} from './types/pokemon';

const STORAGE_LISTINGS_KEY = 'pokedex_us_custom_listings_v1';
const STORAGE_CART_KEY = 'pokedex_us_trade_cart_v1';

export default function App() {
  const [currentKey, setCurrentKey] = useState<string>('0004');
  const [isShiny, setIsShiny] = useState<boolean>(false);

  const [listings, setListings] = useState<UsTradeListing[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LISTINGS_KEY);
      if (saved) {
        const custom: UsTradeListing[] = JSON.parse(saved);
        return [...custom, ...INITIAL_US_TRADE_LISTINGS];
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_US_TRADE_LISTINGS;
  });

  const [cart, setCart] = useState<TradeCartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalDetail, setModalDetail] = useState<ModalDetailData | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const customOnly = listings.filter((item) => item.id.startsWith('user-'));
      localStorage.setItem(STORAGE_LISTINGS_KEY, JSON.stringify(customOnly));
    } catch {
      // Ignore storage errors
    }
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const notify = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2600);
  };

  const currentPokemon = POKEMON_DB[currentKey] ?? POKEMON_DB['0004'];

  const handleAddToCart = (listing: UsTradeListing, mode: CartMode) => {
    setCart((prev) => [...prev, { ...listing, mode }]);
    notify(
      mode === 'buy'
        ? `已加入購買清單：${listing.name}`
        : `已加入以卡換卡清單：${listing.name}`
    );
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const count = cart.length;
    setCart([]);
    setIsCartOpen(false);
    notify(`已成功送出 ${count} 張卡牌的美國市集交易提案`);
  };

  const handlePostListing = (newListing: UsTradeListing) => {
    setListings((prev) => [newListing, ...prev]);
    notify(`已將「${newListing.name}」上架至美國市場交易區`);
  };

  const handleOpenTrendModal = (listing: UsTradeListing) => {
    setModalDetail({
      era: listing.source,
      title: listing.name,
      desc: `${listing.set} · 品相：${listing.condition}`,
      img: listing.img,
      listing,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#pokedex-main"
            onClick={() => setCurrentKey('0004')}
            className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            <span
              className="w-6 h-6 rounded-full border-2 border-slate-900 relative inline-block shrink-0"
              style={{
                background:
                  'linear-gradient(180deg, #ea580c 0%, #ea580c 46%, #0f172a 46%, #0f172a 54%, #ffffff 54%, #ffffff 100%)',
              }}
              aria-hidden="true"
            />
            <span>寶可夢圖鑑 Pokédex</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a
              href="#pokedex-main"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              小火龍圖鑑
            </a>
            <a
              href="#us-trade-section"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              美國交易市場
            </a>
            <a
              href="#hot-tcg-section"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              熱門卡牌
            </a>
            <a
              href="#tw-events-section"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              台灣活動
            </a>
            <a
              href="#gallery-section"
              className="hover:text-orange-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              歷代寫真
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>交易清單</span>
            <span className="font-mono-tabular bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded-md font-extrabold">
              {cart.length}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        <PokedexHero
          currentPokemon={currentPokemon}
          isShiny={isShiny}
          onToggleShiny={() => setIsShiny((s) => !s)}
          onSelectPokemon={setCurrentKey}
          onOpenLightbox={setModalDetail}
          onNotify={notify}
        />

        <UsMarketSection
          listings={listings}
          cartCount={cart.length}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenTrendModal={handleOpenTrendModal}
          onPostListing={handlePostListing}
        />

        <HotTcgSection onOpenLightbox={setModalDetail} />

        <TaiwanEventsSection />

        <GallerySection
          pokemon={currentPokemon}
          isShiny={isShiny}
          onOpenLightbox={setModalDetail}
        />

        <StatsAndEvolutionSection
          currentPokemon={currentPokemon}
          isShiny={isShiny}
          onSelectPokemon={setCurrentKey}
        />
      </main>

      {/* Clean Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4 text-center text-xs sm:text-sm border-t border-slate-800">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="font-semibold text-slate-200">
            小火龍旗艦圖鑑 × 美國 TCG 市場交易中心
          </p>
          <p>
            圖鑑資料參考{' '}
            <a
              href="https://tw.portal-pokemon.com/play/pokedex/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:underline"
            >
              台灣寶可夢官方網站 Pokédex
            </a>{' '}
            · 美國市場報價參考 TCGplayer &amp; PriceCharting 公開成交數據（1 USD ={' '}
            {USD_TO_TWD} TWD）
          </p>
        </div>
      </footer>

      {/* Modals */}
      <DetailModal data={modalDetail} onClose={() => setModalDetail(null)} />
      <CartModal
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl text-sm font-semibold shadow-lg border border-slate-700"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
