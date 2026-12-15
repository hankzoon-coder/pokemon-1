import { useEffect, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { POKE_SPRITE_BASE, TW_EVENTS } from '../data/pokemonData';
import { PokeImage } from './PokeImage';

type EventFilter = 'all' | 'online' | 'offline' | 'live';

export function TaiwanEventsSection() {
  const [filter, setFilter] = useState<EventFilter>('all');
  const [twTime, setTwTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('zh-TW', {
        timeZone: 'Asia/Taipei',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setTwTime(`${formatted} (UTC+8)`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const events = TW_EVENTS.filter((ev) => {
    if (filter === 'online' || filter === 'offline') return ev.type === filter;
    if (filter === 'live') return ev.status === 'live' || ev.statusText.includes('本週');
    return true;
  });

  const filterButtons: { id: EventFilter; label: string }[] = [
    { id: 'all', label: '全部活動' },
    { id: 'online', label: '線上遊戲活動' },
    { id: 'offline', label: '台灣線下實體活動' },
    { id: 'live', label: '目前進行中 / 本週' },
  ];

  return (
    <section
      id="tw-events-section"
      className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            寶可夢線上 ＆ 線下活動行事曆（台灣時間 UTC+8）
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            所有活動日期與開賣時段皆已換算為台灣本地時間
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

      {/* Taiwan Time Banner */}
      <div className="bg-slate-900 text-white rounded-2xl px-5 py-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono-tabular text-orange-300 font-semibold">
            TAIWAN STANDARD TIME (UTC+8)
          </div>
          <div className="text-sm font-semibold text-slate-200 mt-0.5">
            台灣寶可夢中心、道館賽事與線上活動即時對照時間
          </div>
        </div>
        <div className="font-mono-tabular text-base sm:text-lg font-bold text-amber-300">
          {twTime || '載入台灣時間中...'}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {events.map((ev) => (
          <article
            key={ev.id}
            className="bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-orange-300 rounded-2xl p-5 flex flex-col justify-between gap-3.5 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold mb-2">
                  <span className={ev.type === 'online' ? 'text-blue-700' : 'text-orange-700'}>
                    {ev.type === 'online' ? '線上活動' : '台灣線下實體'}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className={ev.status === 'live' ? 'text-emerald-700' : 'text-amber-700'}>
                    {ev.statusText}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {ev.title}
                </h3>
              </div>

              <PokeImage
                src={ev.img}
                fallbackSrc={`${POKE_SPRITE_BASE}/other/official-artwork/4.png`}
                alt={ev.title}
                className="w-14 h-14 object-contain shrink-0"
              />
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-xl px-3 py-2 w-fit">
              <Clock className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span>台灣時間：{ev.timeTW}</span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{ev.desc}</p>

            <div className="flex items-start gap-1.5 text-xs font-medium text-slate-700 pt-3 border-t border-slate-200/80">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
              <span>{ev.loc}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
