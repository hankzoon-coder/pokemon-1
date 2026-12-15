import { POKE_SPRITE_BASE } from '../data/pokemonData';
import { ModalDetailData, PokemonEntry } from '../types/pokemon';
import { PokeImage } from './PokeImage';

interface GallerySectionProps {
  pokemon: PokemonEntry;
  isShiny: boolean;
  onOpenLightbox: (data: ModalDetailData) => void;
}

interface GalleryItem {
  era: string;
  title: string;
  sub: string;
  url: string;
  pixel: boolean;
}

export function GallerySection({
  pokemon,
  isShiny,
  onOpenLightbox,
}: GallerySectionProps) {
  const id = pokemon.artId;
  const shinyPath = isShiny ? 'shiny/' : '';
  const fallback = `${POKE_SPRITE_BASE}/other/official-artwork/${id}.png`;

  const items: GalleryItem[] = [
    {
      era: 'OFFICIAL ART',
      title: '官方標準立繪',
      sub: '現代圖鑑經典視覺',
      url: `${POKE_SPRITE_BASE}/other/official-artwork/${shinyPath}${id}.png`,
      pixel: false,
    },
    {
      era: 'POKÉMON HOME',
      title: 'HOME 3D 高畫質',
      sub: 'Switch 世代立體模型',
      url: `${POKE_SPRITE_BASE}/other/home/${shinyPath}${id}.png`,
      pixel: false,
    },
    ...(pokemon.hasDream
      ? [
          {
            era: 'DREAM WORLD',
            title: '夢境世界向量插畫',
            sub: '繪本風向量筆觸',
            url: `${POKE_SPRITE_BASE}/other/dream-world/${id}.svg`,
            pixel: false,
          },
        ]
      : []),
    {
      era: '3D BATTLE FRONT',
      title: '3D 對戰動態（正面）',
      sub: '待機呼吸動作 GIF',
      url: `${POKE_SPRITE_BASE}/other/showdown/${shinyPath}${id}.gif`,
      pixel: false,
    },
    {
      era: '3D BATTLE BACK',
      title: '3D 對戰動態（背面）',
      sub: '實戰視角背面姿態',
      url: `${POKE_SPRITE_BASE}/other/showdown/back/${shinyPath}${id}.gif`,
      pixel: false,
    },
    ...(pokemon.hasClassic
      ? [
          {
            era: '1996 GEN 1',
            title: '紅 / 藍版 原祖像素',
            sub: 'Game Boy 初代像素',
            url: `${POKE_SPRITE_BASE}/versions/generation-i/red-blue/transparent/${id}.png`,
            pixel: true,
          },
          {
            era: '2000 CRYSTAL',
            title: '水晶版 初代動態圖',
            sub: '首次動態像素演出',
            url: `${POKE_SPRITE_BASE}/versions/generation-ii/crystal/animated/${id}.gif`,
            pixel: true,
          },
          {
            era: '2004 FRLG',
            title: '火紅 / 葉綠版 像素',
            sub: 'GBA 關都重製時期',
            url: `${POKE_SPRITE_BASE}/versions/generation-iii/firered-leafgreen/${id}.png`,
            pixel: true,
          },
          {
            era: '2010 GEN 5',
            title: '黑 / 白版 全動態像素',
            sub: '2D 點陣動畫巔峰',
            url: `${POKE_SPRITE_BASE}/versions/generation-v/black-white/animated/${shinyPath}${id}.gif`,
            pixel: true,
          },
        ]
      : []),
  ];

  return (
    <section
      id="gallery-section"
      className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {pokemon.name} 跨世代圖像典藏館
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            從 1996 年初代點陣到現代 3D 模型 · 點擊任一展品可放大檢視
          </p>
        </div>
        <span className="text-xs font-mono-tabular font-semibold text-slate-500">
          {items.length} 件館藏畫風 · {isShiny ? '異色模式' : '標準色'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {items.map((item) => (
          <button
            key={item.era}
            type="button"
            onClick={() =>
              onOpenLightbox({
                era: item.era,
                title: `${pokemon.name} — ${item.title}`,
                desc: item.sub,
                img: item.url,
                pixel: item.pixel,
              })
            }
            className="text-left bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-orange-400 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 cursor-zoom-in flex flex-col items-center text-center"
          >
            <div className="w-28 h-24 rounded-xl bg-white border border-slate-100 flex items-center justify-center mb-3 p-2">
              <PokeImage
                src={item.url}
                fallbackSrc={fallback}
                alt={item.title}
                className={`max-w-[92px] max-h-[84px] object-contain ${
                  item.pixel ? 'pixelated w-16 h-16' : ''
                }`}
              />
            </div>
            <div className="font-mono-tabular text-[11px] font-bold text-orange-700 tracking-wide mb-0.5">
              {item.era}
            </div>
            <div className="text-sm font-bold text-slate-900">{item.title}</div>
            <div className="text-xs text-slate-500 mt-0.5">{item.sub}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
