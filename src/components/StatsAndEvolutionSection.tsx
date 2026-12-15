import { ArrowRight } from 'lucide-react';
import {
  PAGER_ORDER,
  POKE_SPRITE_BASE,
  POKEMON_DB,
  STAT_LABELS,
} from '../data/pokemonData';
import { PokemonEntry } from '../types/pokemon';
import { PokeImage } from './PokeImage';
import { TypeBadge } from './TypeBadge';

interface StatsAndEvolutionSectionProps {
  currentPokemon: PokemonEntry;
  isShiny: boolean;
  onSelectPokemon: (key: string) => void;
}

export function StatsAndEvolutionSection({
  currentPokemon,
  isShiny,
  onSelectPokemon,
}: StatsAndEvolutionSectionProps) {
  const maxStat = 165;
  const bstTotal = currentPokemon.stats.reduce((sum, val) => sum + val, 0);

  // Radar SVG geometry
  const cx = 140;
  const cy = 130;
  const maxR = 84;
  const getPoint = (angleIdx: number, radius: number): [number, number] => {
    const angle = (Math.PI * 2 * angleIdx) / 6 - Math.PI / 2;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  };

  const dataPolygon = currentPokemon.stats
    .map((v, i) => getPoint(i, Math.min(maxR, (v / maxStat) * maxR)).join(','))
    .join(' ');

  const scrollToHero = () => {
    document.getElementById('pokedex-main')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelect = (key: string) => {
    onSelectPokemon(key);
    scrollToHero();
  };

  const renderEvoCard = (key: string) => {
    const item = POKEMON_DB[key];
    const isActive = currentPokemon.key === key;
    const shinyPath = isShiny ? 'shiny/' : '';
    return (
      <button
        key={key}
        type="button"
        onClick={() => handleSelect(key)}
        className={`w-full rounded-2xl p-4 text-center border transition-all duration-200 hover:-translate-y-1 cursor-pointer ${
          isActive
            ? 'bg-orange-50/70 border-orange-400 shadow-sm'
            : 'bg-slate-50/80 border-slate-200 hover:border-orange-300 hover:bg-white'
        }`}
      >
        <div className="flex items-center justify-center gap-2 mb-2.5">
          <PokeImage
            src={`${POKE_SPRITE_BASE}/other/official-artwork/${shinyPath}${item.artId}.png`}
            fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/${item.artId}.png`}
            alt={item.name}
            className="w-24 h-24 object-contain"
          />
          <PokeImage
            src={`${POKE_SPRITE_BASE}/other/showdown/${shinyPath}${item.artId}.gif`}
            fallbackSrc={`${POKE_SPRITE_BASE}/other/home/${item.artId}.png`}
            alt={`${item.name} 動態`}
            className="w-11 h-11 object-contain"
          />
        </div>
        <div className="font-mono-tabular text-xs font-bold text-slate-500">{item.no}</div>
        <div className="text-base font-bold text-slate-900 mt-0.5 mb-2">{item.name}</div>
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {item.types.map((t) => (
            <TypeBadge key={t} type={t} compact />
          ))}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Base Stats & Radar */}
      <section
        id="stats-section"
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {currentPokemon.name} 能力值（種族值分佈）
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              官方圖鑑 15 階能量條 × 六項能力雷達圖
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-bold text-slate-500">
            BASE STAT TOTAL · {bstTotal}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            {currentPokemon.stats.map((val, idx) => {
              const filledCount = Math.min(
                15,
                Math.max(1, Math.round((val / maxStat) * 15))
              );
              return (
                <div
                  key={STAT_LABELS[idx]}
                  className="grid grid-cols-[56px_44px_1fr] items-center gap-3"
                >
                  <span className="text-sm font-bold text-slate-700">
                    {STAT_LABELS[idx]}
                  </span>
                  <span className="font-mono-tabular text-sm font-bold text-orange-700 text-right">
                    {val}
                  </span>
                  <div className="grid grid-cols-15 gap-1 h-4">
                    {Array.from({ length: 15 }, (_, segIdx) => (
                      <div
                        key={segIdx}
                        className={`rounded-xs ${
                          segIdx < filledCount
                            ? 'bg-gradient-to-b from-orange-400 to-orange-600'
                            : 'bg-slate-200/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="mt-4 flex items-center justify-between bg-orange-50 border border-orange-200/70 rounded-xl px-4 py-3">
              <span className="text-sm font-bold text-orange-900">
                種族值總和 (Total)
              </span>
              <span className="font-mono-tabular text-xl font-extrabold text-orange-700">
                {bstTotal}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col items-center">
            <svg
              viewBox="0 0 280 260"
              className="w-full max-w-[270px] h-auto"
              aria-label="六維能力雷達圖"
            >
              {[0.33, 0.66, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={STAT_LABELS.map((_, i) =>
                    getPoint(i, maxR * scale).join(',')
                  ).join(' ')}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                />
              ))}

              {STAT_LABELS.map((lbl, i) => {
                const [x, y] = getPoint(i, maxR);
                const [lx, ly] = getPoint(i, maxR + 22);
                return (
                  <g key={lbl}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={x}
                      y2={y}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                    <text
                      x={lx}
                      y={ly + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#1e293b"
                    >
                      {lbl} {currentPokemon.stats[i]}
                    </text>
                  </g>
                );
              })}

              <polygon
                points={dataPolygon}
                fill="rgba(234, 88, 12, 0.25)"
                stroke="#ea580c"
                strokeWidth="2.5"
              />
            </svg>
            <span className="text-xs font-semibold text-slate-500 mt-1">
              六項能力平衡雷達圖
            </span>
          </div>
        </div>
      </section>

      {/* Evolution Chain & Mega / Gigantamax Forms */}
      <section
        id="evolution-section"
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              小火龍進化路線與特別樣子
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              立繪 × 動態 3D 雙圖同框展示 · 點擊卡片即可切換主圖鑑檢視
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-4">
          {renderEvoCard('0004')}
          <div className="flex lg:flex-col items-center justify-center gap-1.5 text-xs font-bold text-slate-600 py-1">
            <ArrowRight className="w-5 h-5 text-orange-600 rotate-90 lg:rotate-0" />
            <span className="font-mono-tabular">Lv.16 進化</span>
          </div>
          {renderEvoCard('0005')}
          <div className="flex lg:flex-col items-center justify-center gap-1.5 text-xs font-bold text-slate-600 py-1">
            <ArrowRight className="w-5 h-5 text-orange-600 rotate-90 lg:rotate-0" />
            <span className="font-mono-tabular">Lv.36 進化</span>
          </div>
          {renderEvoCard('0006')}
        </div>

        <div className="mt-7 pt-6 border-t border-dashed border-slate-200">
          <h3 className="text-sm font-bold text-slate-700 mb-4">
            噴火龍的特別樣子（超級進化 / 超極巨化）
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['0006X', '0006Y', '0006G'].map((key) => renderEvoCard(key))}
          </div>
        </div>
      </section>

      {/* Mini Kanto Starter Switcher */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              關都最初的夥伴圖鑑（No.0001 – No.0009）
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              點擊任一關都御三家角色，立即切換上方主舞台圖鑑資料
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSelect('0004')}
            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            回到主角小火龍
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-3">
          {PAGER_ORDER.map((key) => {
            const item = POKEMON_DB[key];
            const isActive = currentPokemon.key === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelect(key)}
                className={`rounded-2xl p-3 text-center border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col items-center ${
                  isActive
                    ? 'bg-orange-50 border-orange-400'
                    : 'bg-slate-50/70 border-slate-200 hover:border-orange-300 hover:bg-white'
                }`}
              >
                <PokeImage
                  src={`${POKE_SPRITE_BASE}/other/home/${item.artId}.png`}
                  fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/${item.artId}.png`}
                  alt={item.name}
                  className="w-16 h-16 object-contain mb-2"
                />
                <div className="font-mono-tabular text-[11px] font-bold text-slate-500">
                  {item.no}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5 mb-2">
                  {item.name}
                </div>
                <div className="flex items-center justify-center gap-1 flex-wrap">
                  {item.types.map((t) => (
                    <TypeBadge key={t} type={t} compact />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
