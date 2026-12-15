import { useMemo, useState } from 'react';
import { LineChart, Plus, Repeat, ShoppingBag } from 'lucide-react';
import { POKE_SPRITE_BASE, USD_TO_TWD } from '../data/pokemonData';
import { CartMode, TradeCategory, UsTradeListing } from '../types/pokemon';
import { PokeImage } from './PokeImage';

type FilterMode = 'all' | TradeCategory;
type CurrencyMode = 'both' | 'usd' | 'twd';
type SortMode = 'hot' | 'desc' | 'asc';

interface UsMarketSectionProps {
  listings: UsTradeListing[];
  cartCount: number;
  onAddToCart: (listing: UsTradeListing, mode: CartMode) => void;
  onOpenCart: () => void;
  onOpenTrendModal: (listing: UsTradeListing) => void;
  onPostListing: (listing: UsTradeListing) => void;
}

export function UsMarketSection({
  listings,
  cartCount,
  onAddToCart,
  onOpenCart,
  onOpenTrendModal,
  onPostListing,
}: UsMarketSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>('both');
  const [sortMode, setSortMode] = useState<SortMode>('hot');

  const [cardName, setCardName] = useState('');
  const [cardSet, setCardSet] = useState('');
  const [cardCond, setCardCond] = useState('NM (Near Mint)');
  const [cardUsd, setCardUsd] = useState('');

  const filteredListings = useMemo(() => {
    const base =
      filter === 'all' ? [...listings] : listings.filter((item) => item.cat.includes(filter));
    if (sortMode === 'desc') return base.sort((a, b) => b.usd - a.usd);
    if (sortMode === 'asc') return base.sort((a, b) => a.usd - b.usd);
    return base;
  }, [listings, filter, sortMode]);

  const formatPrice = (usd: number) => {
    const twd = Math.round(usd * USD_TO_TWD).toLocaleString('en-US');
    const usdStr = `$${usd.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
    if (currencyMode === 'usd') return { main: `${usdStr} USD`, sub: 'US Market Price' };
    if (currencyMode === 'twd') return { main: `NT$ ${twd}`, sub: `美金原價 ${usdStr}` };
    return { main: `${usdStr} USD`, sub: `約 NT$ ${twd}` };
  };

  const handleSubmitListing = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = cardName.trim();
    const trimmedSet = cardSet.trim();
    const parsedUsd = parseFloat(cardUsd);
    if (!trimmedName || !trimmedSet || Number.isNaN(parsedUsd) || parsedUsd <= 0) return;

    const artId =
      trimmedName.toLowerCase().includes('charizard') || trimmedName.includes('噴火龍')
        ? 6
        : 4;

    onPostListing({
      id: `user-${Date.now()}`,
      cat: ['user-post', 'charmander-line'],
      source: '玩家自訂掛單 · US Benchmark',
      name: trimmedName,
      set: trimmedSet,
      condition: cardCond,
      usd: parsedUsd,
      psa10Usd: Math.round(parsedUsd * 3.2 * 100) / 100,
      psaLabel: `自訂美元掛單 · 依 1 USD = ${USD_TO_TWD} TWD 換算`,
      trend: 'NEW',
      trendUp: true,
      history: [
        parsedUsd * 0.85,
        parsedUsd * 0.9,
        parsedUsd * 0.93,
        parsedUsd * 0.96,
        parsedUsd * 0.98,
        parsedUsd,
      ],
      img: `${POKE_SPRITE_BASE}/other/official-artwork/${artId}.png`,
    });

    setCardName('');
    setCardSet('');
    setCardUsd('');
  };

  const filterOptions: { id: FilterMode; label: string }[] = [
    { id: 'all', label: '全部美國掛單' },
    { id: 'charmander-line', label: '小火龍 / 噴火龍線' },
    { id: 'chase-2026', label: '2026 美國天價卡' },
    { id: 'user-post', label: '玩家自訂交換' },
  ];

  return (
    <section
      id="us-trade-section"
      className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            美國寶可夢卡牌交易中心
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            以美國 TCGplayer / PriceCharting 英語原版成交市價為主 · 點擊卡圖可檢視 6 個月走勢
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-semibold text-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ShoppingBag className="w-4 h-4 text-blue-600" />
          <span>查看交易車</span>
          <span className="font-mono-tabular font-bold text-blue-700">({cartCount})</span>
        </button>
      </div>

      {/* US Benchmark Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 mb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <div className="text-xs font-mono-tabular font-semibold tracking-wider text-blue-300 mb-1.5">
            US MARKET BENCHMARK · TCGPLAYER &amp; PRICECHARTING (2026/11–12)
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
            美國英語原版實盤報價 ＆ 玩家交換平台
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            以美國 Near Mint (NM) 成交市價、TCGplayer 掛單深度與 PSA 10 鑑定均價為基準，換算參考匯率{' '}
            <span className="font-mono-tabular font-semibold text-amber-300">
              1 USD = {USD_TO_TWD} TWD
            </span>
            。
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white/10 border border-white/15 rounded-xl p-3">
            <div className="text-xs text-slate-300">小火龍 151 IR</div>
            <div className="font-mono-tabular text-lg font-bold text-amber-300 mt-0.5">
              $78.06
            </div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-xl p-3">
            <div className="text-xs text-slate-300">噴火龍 151 SIR</div>
            <div className="font-mono-tabular text-lg font-bold text-amber-300 mt-0.5">
              $279.79
            </div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-xl p-3">
            <div className="text-xs text-slate-300">超級噴火龍X SIR</div>
            <div className="font-mono-tabular text-lg font-bold text-amber-300 mt-0.5">
              $514.65
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Currency Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === opt.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex bg-slate-200/80 p-1 rounded-xl gap-1">
            {(
              [
                { id: 'both', label: 'USD + 台幣' },
                { id: 'usd', label: '僅 USD' },
                { id: 'twd', label: '僅台幣' },
              ] as { id: CurrencyMode; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setCurrencyMode(btn.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  currencyMode === btn.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            aria-label="排序美國掛單"
            className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="hot">排序：美國熱度優先</option>
            <option value="desc">美元價格：高 → 低</option>
            <option value="asc">美元價格：低 → 高</option>
          </select>
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl text-sm text-slate-500">
          目前此分類尚無掛單，歡迎使用下方表單上架你的卡牌。
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredListings.map((item) => {
            const pDisp = formatPrice(item.usd);
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  {/* Quiet 1-line unboxed metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="text-slate-500 font-medium truncate">{item.source}</span>
                    <span
                      className={`font-mono-tabular font-bold shrink-0 ${
                        item.trendUp ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {item.trendUp ? '漲 ' : '跌 '}
                      {item.trend}
                    </span>
                  </div>

                  {/* Card Visual + Title */}
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenTrendModal(item)}
                      title="點擊查看美國 6 個月價格走勢圖"
                      className="w-24 h-28 shrink-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center p-2 cursor-pointer hover:border-blue-400 transition-colors"
                    >
                      <PokeImage
                        src={item.img}
                        fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/4.png`}
                        alt={item.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </button>

                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{item.set}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-slate-600">
                        <span>{item.condition}</span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => onOpenTrendModal(item)}
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                        >
                          <LineChart className="w-3.5 h-3.5" />
                          走勢圖
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price + Actions */}
                <div className="space-y-3">
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono-tabular text-lg font-extrabold text-slate-900">
                        {pDisp.main}
                      </span>
                      <span className="font-mono-tabular text-xs font-bold text-orange-700">
                        {pDisp.sub}
                      </span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-200/80 text-xs text-slate-500">
                      {item.psaLabel}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, 'buy')}
                      className="py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate"
                    >
                      加入購買 ({pDisp.main})
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, 'swap')}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-orange-300 hover:bg-orange-50 text-orange-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Repeat className="w-3.5 h-3.5" />
                      以卡換卡
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Post New Listing Form */}
      <form
        onSubmit={handleSubmitListing}
        className="mt-7 bg-slate-50 border border-dashed border-amber-400 rounded-2xl p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-slate-900">
            刊登美國市價掛單 / 發起以卡換卡
          </h3>
          <span className="text-xs text-slate-500">
            輸入美元報價將自動依 <span className="font-mono-tabular">{USD_TO_TWD}</span> 換算台幣參考價並儲存於瀏覽器
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
          <input
            type="text"
            required
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="卡牌名稱 (如：Charmander 168/165)"
            className="lg:col-span-4 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            required
            value={cardSet}
            onChange={(e) => setCardSet(e.target.value)}
            placeholder="系列 (如：SV 151 EN)"
            className="lg:col-span-3 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
          <select
            value={cardCond}
            onChange={(e) => setCardCond(e.target.value)}
            aria-label="選擇品相"
            className="lg:col-span-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="NM (Near Mint)">品相：NM (Near Mint)</option>
            <option value="PSA 10 Gem Mint">品相：PSA 10 鑑定卡</option>
            <option value="LP (Lightly Played)">品相：LP (微瑕)</option>
          </select>
          <input
            type="number"
            step="0.01"
            min="1"
            required
            value={cardUsd}
            onChange={(e) => setCardUsd(e.target.value)}
            placeholder="美國報價 (USD $)"
            className="lg:col-span-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-mono-tabular focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="lg:col-span-1 inline-flex items-center justify-center gap-1 py-2 px-4 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            上架
          </button>
        </div>
      </form>
    </section>
  );
}
