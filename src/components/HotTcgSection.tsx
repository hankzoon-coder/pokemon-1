import { useState } from 'react';
import { HOT_TCG_CARDS, POKE_SPRITE_BASE } from '../data/pokemonData';
import { HotTcgCategory, ModalDetailData, TcgCardTheme } from '../types/pokemon';
import { PokeImage } from './PokeImage';

type TcgFilter = 'all' | HotTcgCategory;

interface HotTcgSectionProps {
  onOpenLightbox: (data: ModalDetailData) => void;
}

const FOIL_THEMES: Record<TcgCardTheme, string> = {
  fire: 'bg-gradient-to-br from-red-950 via-red-700 to-orange-500 border-amber-200/80',
  steel: 'bg-gradient-to-br from-slate-900 via-slate-700 to-sky-700 border-slate-300/80',
  rgb: 'bg-gradient-to-br from-rose-600 via-emerald-500 to-blue-600 border-amber-200/90',
  electric: 'bg-gradient-to-br from-slate-900 via-amber-800 to-yellow-500 border-yellow-200/80',
  psychic: 'bg-gradient-to-br from-indigo-950 via-purple-800 to-fuchsia-600 border-purple-200/80',
};

export function HotTcgSection({ onOpenLightbox }: HotTcgSectionProps) {
  const [filter, setFilter] = useState<TcgFilter>('all');

  const cards =
    filter === 'all'
      ? HOT_TCG_CARDS
      : HOT_TCG_CARDS.filter((c) => c.cat.includes(filter));

  const filterButtons: { id: TcgFilter; label: string }[] = [
    { id: 'all', label: '全部熱門卡' },
    { id: 'm7', label: '12/4 新彈波導探求者' },
    { id: '30th', label: '30週年追卡' },
    { id: 'charizard', label: '噴火龍家族' },
    { id: 'pocket', label: 'TCG Pocket' },
  ];

  return (
    <section
      id="hot-tcg-section"
      className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            熱門寶可夢卡牌展覽（2026年12月 繁中版 / 30週年熱搜）
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            點擊任一張閃卡可開啟高解析度燈箱檢視卡圖細節
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === btn.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.id} className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  era: card.rarity,
                  title: card.name,
                  desc: `${card.set} · ${card.note}`,
                  img: card.art,
                })
              }
              className={`text-left rounded-2xl p-4 text-white border-2 min-h-[295px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1.5 shadow-md cursor-pointer ${FOIL_THEMES[card.theme]}`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="font-mono-tabular tracking-wide">{card.rarity}</span>
                <span className="font-mono-tabular">{card.hp}</span>
              </div>

              <div className="h-36 my-3 rounded-xl bg-black/20 border border-white/25 flex items-center justify-center p-2">
                <PokeImage
                  src={card.art}
                  fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/6.png`}
                  alt={card.name}
                  className="max-h-32 max-w-full object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="bg-slate-950/60 backdrop-blur-xs rounded-xl p-3">
                <div className="font-bold text-sm text-white">{card.name}</div>
                <div className="text-xs text-white/80 mt-0.5">{card.set}</div>
                <div className="text-xs text-amber-200 font-medium mt-1">{card.move}</div>
              </div>
            </button>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="text-xs font-bold text-orange-700 mb-1">{card.priceTag}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{card.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
