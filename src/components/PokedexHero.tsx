import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, Sparkles, Volume2 } from 'lucide-react';
import {
  getPokemonSpriteUrl,
  PAGER_ORDER,
  POKE_SPRITE_BASE,
  POKEMON_DB,
} from '../data/pokemonData';
import { ArtStyle, FlameMood, ModalDetailData, PokemonEntry } from '../types/pokemon';
import { ParticleCanvas } from './ParticleCanvas';
import { PokeImage } from './PokeImage';
import { TypeBadge } from './TypeBadge';

interface PokedexHeroProps {
  currentPokemon: PokemonEntry;
  isShiny: boolean;
  onToggleShiny: () => void;
  onSelectPokemon: (key: string) => void;
  onOpenLightbox: (data: ModalDetailData) => void;
  onNotify: (message: string) => void;
}

const FLAME_MOODS: {
  id: FlameMood;
  label: string;
  tag: string;
  caption: string;
}[] = [
  {
    id: 'normal',
    label: '日常健康',
    tag: '元氣滿滿',
    caption: '尾巴上的火焰穩定燃燒著，代表小火龍現在身體健康、活力充沛。',
  },
  {
    id: 'battle',
    label: '激昂戰鬥',
    tag: '猛火狀態',
    caption: '戰意高昂，猛火特性隨時準備發動，尾巴火焰正劇烈高溫燃燒。',
  },
  {
    id: 'weak',
    label: '沒有活力',
    tag: '火勢微弱',
    caption: '在沒有活力時，尾巴的火勢會明顯變弱，記得帶牠去寶可夢中心休息。',
  },
  {
    id: 'rain',
    label: '下雨時刻',
    tag: '尖端冒白煙',
    caption: '被雨淋濕時尾巴尖端會冒出白煙，快幫忙撐傘或躲進避雨處吧。',
  },
];

const RELATED_ITEMS = [
  { name: '精靈球', slug: 'poke-ball' },
  { name: '木炭', slug: 'charcoal' },
  { name: '噴火龍進化石 X', slug: 'charizardite-x' },
  { name: '噴火龍進化石 Y', slug: 'charizardite-y' },
];

export function PokedexHero({
  currentPokemon,
  isShiny,
  onToggleShiny,
  onSelectPokemon,
  onOpenLightbox,
  onNotify,
}: PokedexHeroProps) {
  const [artStyle, setArtStyle] = useState<ArtStyle>('official');
  const [isBackView, setIsBackView] = useState(false);
  const [flameMood, setFlameMood] = useState<FlameMood>('normal');
  const [loreIndex, setLoreIndex] = useState(0);
  const [abilityIndex, setAbilityIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setLoreIndex(0);
    setAbilityIndex(0);
    if (artStyle === 'dream' && !currentPokemon.hasDream) {
      setArtStyle('official');
    }
    if (artStyle === 'gen5' && !currentPokemon.hasClassic) {
      setArtStyle('official');
    }
  }, [currentPokemon.key, currentPokemon.hasDream, currentPokemon.hasClassic, artStyle]);

  const supportsBack =
    artStyle === 'showdown' || (artStyle === 'gen5' && currentPokemon.hasClassic);

  useEffect(() => {
    if (!supportsBack && isBackView) {
      setIsBackView(false);
    }
  }, [supportsBack, isBackView]);

  const basePagerKey = currentPokemon.key.startsWith('0006') ? '0006' : currentPokemon.key;
  const currentIdx = PAGER_ORDER.indexOf(basePagerKey);
  const prevPokemon =
    POKEMON_DB[PAGER_ORDER[(currentIdx - 1 + PAGER_ORDER.length) % PAGER_ORDER.length]];
  const nextPokemon = POKEMON_DB[PAGER_ORDER[(currentIdx + 1) % PAGER_ORDER.length]];

  const activeSpriteUrl = getPokemonSpriteUrl(
    currentPokemon,
    artStyle,
    isShiny,
    supportsBack ? isBackView : false
  );

  const fallbackArtwork = `${POKE_SPRITE_BASE}/other/official-artwork/${currentPokemon.artId}.png`;

  const isCharizardFamily = ['0004', '0005', '0006', '0006X', '0006Y', '0006G'].includes(
    currentPokemon.key
  );

  const activeFlame = FLAME_MOODS.find((m) => m.id === flameMood) ?? FLAME_MOODS[0];

  const stageBgClass: Record<PokemonEntry['theme'], string> = {
    fire: 'bg-gradient-to-br from-orange-50 via-amber-50/70 to-orange-100/80',
    grass: 'bg-gradient-to-br from-emerald-50 via-green-50/70 to-emerald-100/80',
    water: 'bg-gradient-to-br from-sky-50 via-blue-50/70 to-sky-100/80',
    dragon: 'bg-gradient-to-br from-indigo-50 via-slate-50 to-indigo-100/80',
  };

  const imgFilterClass =
    isCharizardFamily && flameMood === 'battle'
      ? 'drop-shadow-[0_0_24px_rgba(234,88,12,0.7)] scale-105'
      : isCharizardFamily && flameMood === 'weak'
        ? 'grayscale-[30%] brightness-90'
        : isCharizardFamily && flameMood === 'rain'
          ? 'drop-shadow-[0_14px_20px_rgba(14,165,233,0.45)]'
          : 'drop-shadow-[0_18px_22px_rgba(15,23,42,0.2)]';

  const handlePlayCry = () => {
    const audio = new Audio(
      `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${currentPokemon.artId}.ogg`
    );
    audio.volume = 0.45;
    audio
      .play()
      .then(() => onNotify(`正在播放 ${currentPokemon.name} 的官方圖鑑叫聲`))
      .catch(() => {
        try {
          const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(340, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.14);
          osc.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.28);
          gain.gain.setValueAtTime(0.18, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.3);
          onNotify(`已播放 ${currentPokemon.name} 示意音效`);
        } catch {
          onNotify(`已觸發 ${currentPokemon.name} 叫聲`);
        }
      });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = searchQuery.trim().toLowerCase();
    if (!raw) return;
    const found = Object.values(POKEMON_DB).find(
      (p) =>
        p.key.toLowerCase() === raw ||
        p.no.toLowerCase().includes(raw) ||
        p.name.includes(raw) ||
        p.en.toLowerCase().includes(raw)
    );
    if (found) {
      onSelectPokemon(found.key);
      onNotify(`已載入 ${found.no} ${found.name}`);
      setSearchQuery('');
    } else {
      onNotify('找不到符合的寶可夢（收錄 No.0001–0009 與噴火龍特別樣子）');
    }
  };

  const activeAbility =
    currentPokemon.abilities[abilityIndex] ?? currentPokemon.abilities[0];
  const activeLore = currentPokemon.lores[loreIndex] ?? currentPokemon.lores[0];

  const artStyleOptions: { id: ArtStyle; label: string; visible: boolean }[] = [
    { id: 'official', label: '官方立繪', visible: true },
    { id: 'home', label: 'HOME 3D', visible: true },
    { id: 'dream', label: '夢境插畫', visible: currentPokemon.hasDream },
    { id: 'showdown', label: '3D 戰鬥動畫', visible: true },
    { id: 'gen5', label: '黑白動態像素', visible: currentPokemon.hasClassic },
  ];

  return (
    <section id="pokedex-main" className="scroll-mt-24">
      {/* Navigation Pager & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectPokemon(prevPokemon.key)}
            className="inline-flex items-center gap-2.5 bg-white border border-slate-200 hover:border-orange-400 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-slate-500" />
            <PokeImage
              src={`${POKE_SPRITE_BASE}/${prevPokemon.artId}.png`}
              fallbackSrc={fallbackArtwork}
              alt={prevPokemon.name}
              className="w-7 h-7 object-contain"
            />
            <span className="font-mono-tabular text-xs text-slate-500">{prevPokemon.no}</span>
            <span className="whitespace-nowrap">{prevPokemon.name}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPokemon(nextPokemon.key)}
            className="inline-flex items-center gap-2.5 bg-white border border-slate-200 hover:border-orange-400 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            <span className="whitespace-nowrap">{nextPokemon.name}</span>
            <span className="font-mono-tabular text-xs text-slate-500">{nextPokemon.no}</span>
            <PokeImage
              src={`${POKE_SPRITE_BASE}/${nextPokemon.artId}.png`}
              fallbackSrc={fallbackArtwork}
              alt={nextPokemon.name}
              className="w-7 h-7 object-contain"
            />
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋編號或名稱 (如 0004 / 噴火龍)"
              aria-label="搜尋寶可夢"
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-slate-900 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            搜尋圖鑑
          </button>
        </form>
      </div>

      {/* Main Split Showcase */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Visual Stage */}
          <div
            className={`lg:col-span-6 relative p-6 sm:p-7 flex flex-col justify-between min-h-[500px] overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200 ${stageBgClass[currentPokemon.theme]}`}
          >
            <ParticleCanvas theme={currentPokemon.theme} flameMood={flameMood} />

            {/* Top Action Row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tabular text-xs font-bold tracking-wider text-slate-600">
                關都圖鑑 · {currentPokemon.no}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayCry}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white border border-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Volume2 className="w-3.5 h-3.5 text-orange-600" />
                  播放叫聲
                </button>
                {supportsBack && (
                  <button
                    type="button"
                    onClick={() => setIsBackView((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isBackView
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white/90 hover:bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    轉向背面
                  </button>
                )}
                <button
                  type="button"
                  onClick={onToggleShiny}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isShiny
                      ? 'bg-orange-600 text-white border-orange-600'
                      : 'bg-white/90 hover:bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isShiny ? '異色型態 ON' : '異色型態'}
                </button>
              </div>
            </div>

            {/* Art Style Switcher */}
            <div className="relative z-10 flex justify-center mt-4">
              <div className="inline-flex flex-wrap justify-center gap-1 p-1 bg-white/85 backdrop-blur-sm border border-slate-200/80 rounded-xl">
                {artStyleOptions
                  .filter((opt) => opt.visible)
                  .map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setArtStyle(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        artStyle === opt.id
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
              </div>
            </div>

            {/* Center Artwork */}
            <div className="relative z-10 my-6 flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    era: artStyle.toUpperCase(),
                    title: `${currentPokemon.name} 主舞台圖像`,
                    desc: isShiny ? '異色閃光型態' : '標準原色型態',
                    img: activeSpriteUrl,
                    pixel: artStyle === 'gen5',
                  })
                }
                title="點擊放大檢視圖片"
                className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center group cursor-zoom-in focus:outline-none"
              >
                <div className="absolute inset-3 rounded-full border border-dashed border-orange-400/35 animate-spin-slow" />
                <div className="absolute inset-8 rounded-full bg-white/75 shadow-inner" />
                <PokeImage
                  src={activeSpriteUrl}
                  fallbackSrc={fallbackArtwork}
                  alt={currentPokemon.name}
                  fallbackLabel={currentPokemon.name}
                  className={`relative z-10 max-w-[220px] max-h-[220px] object-contain animate-float-gentle transition-transform duration-200 group-hover:scale-105 ${
                    artStyle === 'gen5' ? 'pixelated min-w-[160px] min-h-[160px]' : ''
                  } ${imgFilterClass}`}
                />
              </button>
            </div>

            {/* Charmander Tail Flame Vitality Simulator */}
            {isCharizardFamily ? (
              <div className="relative z-10 bg-white/95 border border-slate-200 rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-bold text-slate-800">
                    小火龍尾巴火焰生命力模擬
                  </span>
                  <span className="text-xs font-semibold text-orange-700">
                    {activeFlame.tag}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {FLAME_MOODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFlameMood(m.id)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        flameMood === m.id
                          ? 'bg-orange-600 text-white border-orange-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                  {activeFlame.caption}
                </p>
              </div>
            ) : (
              <div className="relative z-10 text-center text-xs text-slate-500">
                點擊中央寶可夢圖案可開啟高清燈箱檢視
              </div>
            )}
          </div>

          {/* Right Information Panel */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                <span className="font-mono-tabular font-bold text-orange-600 text-sm">
                  {currentPokemon.no}
                </span>
                <span>
                  {currentPokemon.jp} · {currentPokemon.en}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                  {currentPokemon.name}
                </h1>
                <div className="flex items-center gap-2">
                  {currentPokemon.types.map((t) => (
                    <TypeBadge key={t} type={t} />
                  ))}
                </div>
              </div>
            </div>

            {/* Lore Tabs & Description */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {currentPokemon.lores.map((item, idx) => (
                  <button
                    key={item.ver}
                    type="button"
                    onClick={() => setLoreIndex(idx)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      loreIndex === idx
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {item.ver}
                  </button>
                ))}
              </div>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {activeLore.text}
              </p>
            </div>

            {/* Physical Specs & Abilities */}
            <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 bg-white">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">身高</div>
                  <div className="font-mono-tabular text-base font-bold text-slate-900">
                    {currentPokemon.height}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">體重</div>
                  <div className="font-mono-tabular text-base font-bold text-slate-900">
                    {currentPokemon.weight}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">性別</div>
                  <div className="text-base font-bold text-slate-900">
                    {currentPokemon.gender}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">分類</div>
                  <div className="text-sm font-bold text-slate-900">
                    {currentPokemon.category}
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <div className="text-xs text-slate-500 mb-2">
                  特性（點擊切換詳細說明）
                </div>
                <div className="flex flex-wrap gap-2 mb-2.5">
                  {currentPokemon.abilities.map((ab, idx) => (
                    <button
                      key={ab.name}
                      type="button"
                      onClick={() => setAbilityIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        abilityIndex === idx
                          ? 'bg-orange-50 border-orange-300 text-orange-800'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {ab.name}
                    </button>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 rounded-xl px-3.5 py-2.5">
                  <strong className="text-slate-900">{activeAbility.name}：</strong>
                  {activeAbility.desc}
                </p>
              </div>
            </div>

            {/* Related Items Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-600">
              <span className="font-semibold text-slate-500">關聯道具：</span>
              {RELATED_ITEMS.map((item) => (
                <span
                  key={item.slug}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700"
                >
                  <PokeImage
                    src={`${POKE_SPRITE_BASE.replace('/pokemon', '/items')}/${item.slug}.png`}
                    alt={item.name}
                    className="w-5 h-5 object-contain pixelated"
                  />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
