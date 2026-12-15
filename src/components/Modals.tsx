import { Trash2, X } from 'lucide-react';
import { POKE_SPRITE_BASE, USD_TO_TWD } from '../data/pokemonData';
import { ModalDetailData, TradeCartItem } from '../types/pokemon';
import { PokeImage } from './PokeImage';

interface DetailModalProps {
  data: ModalDetailData | null;
  onClose: () => void;
}

export function DetailModal({ data, onClose }: DetailModalProps) {
  if (!data) return null;

  const listing = data.listing;
  const months = ['07月', '08月', '09月', '10月', '11月', '12月'];

  let coords: { x: number; y: number; v: number; m: string }[] = [];
  let polyline = '';

  if (listing) {
    const pts = listing.history;
    const minV = Math.min(...pts) * 0.92;
    const maxV = Math.max(...pts) * 1.06;
    coords = pts.map((v, i) => {
      const x = 35 + i * 78;
      const y = 85 - ((v - minV) / (maxV - minV || 1)) * 62;
      return { x, y, v, m: months[i] ?? '' };
    });
    polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
    >
      <div
        className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-6 relative max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉視窗"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="h-60 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 p-4">
          <PokeImage
            src={data.img}
            fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/4.png`}
            alt={data.title}
            className={`max-w-[210px] max-h-[210px] object-contain ${
              data.pixel ? 'pixelated w-36 h-36' : ''
            }`}
          />
        </div>

        <div className="font-mono-tabular text-xs font-bold text-orange-700 tracking-wide">
          {data.era}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mt-1">{data.title}</h3>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{data.desc}</p>

        {listing && (
          <div className="mt-4 bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-slate-700">美國 6 個月價格走勢 (USD)</span>
              <span className="font-mono-tabular text-blue-700">
                最新 ${listing.usd.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
              </span>
            </div>
            <svg viewBox="0 0 460 115" className="w-full h-28">
              <polyline
                points={polyline}
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {coords.map((c) => (
                <g key={c.m}>
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r="4.5"
                    fill="#ea580c"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={c.x}
                    y="108"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748b"
                    fontWeight="700"
                  >
                    {c.m}
                  </text>
                  <text
                    x={c.x}
                    y={c.y - 9}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#0f172a"
                    fontWeight="800"
                  >
                    ${c.v >= 1000 ? Math.round(c.v).toLocaleString() : c.v.toFixed(0)}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600 mt-2 pt-2 border-t border-slate-200">
              <span>{listing.psaLabel}</span>
              <span className="font-mono-tabular text-orange-700">
                約 NT$ {Math.round(listing.usd * USD_TO_TWD).toLocaleString('en-US')}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface CartModalProps {
  isOpen: boolean;
  items: TradeCartItem[];
  onClose: () => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export function CartModal({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onCheckout,
}: CartModalProps) {
  if (!isOpen) return null;

  const totalUsd = items.reduce((sum, item) => sum + item.usd, 0);
  const totalTwd = Math.round(totalUsd * USD_TO_TWD);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="美國市集交易清單"
    >
      <div
        className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-6 relative max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉清單"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold text-slate-900">我的美國市集交易／交換清單</h3>
        <p className="text-xs text-slate-500 mt-1">
          依美國 TCGplayer 市場報價計算總額（1 USD = {USD_TO_TWD} TWD）
        </p>

        <div className="my-5 space-y-2.5">
          {items.length === 0 ? (
            <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-sm text-slate-500">
              交易清單目前是空的，請從美國市集挑選心儀的卡牌。
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <PokeImage
                    src={item.img}
                    fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/4.png`}
                    alt={item.name}
                    className="w-11 h-11 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5 font-mono-tabular">
                      {item.mode === 'buy' ? '美金直購' : '以卡換卡提案'} · $
                      {item.usd.toFixed(2)} USD (約 NT${' '}
                      {Math.round(item.usd * USD_TO_TWD).toLocaleString('en-US')})
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(idx)}
                  aria-label={`移除 ${item.name}`}
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="bg-orange-50 border border-orange-200/80 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-600">預估總交易額</div>
            <div className="font-mono-tabular text-xl font-extrabold text-slate-900 mt-0.5">
              ${totalUsd.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              USD
            </div>
            <div className="font-mono-tabular text-xs font-bold text-orange-700 mt-0.5">
              約 NT$ {totalTwd.toLocaleString('en-US')} (匯率 {USD_TO_TWD})
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckout}
            disabled={items.length === 0}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            送出交易提案
          </button>
        </div>
      </div>
    </div>
  );
}
