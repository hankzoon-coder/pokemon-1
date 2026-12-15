import { PokemonType } from '../types/pokemon';

const TYPE_STYLES: Record<PokemonType, string> = {
  火: 'bg-gradient-to-br from-orange-500 to-red-600 text-white',
  飛行: 'bg-gradient-to-br from-sky-400 to-blue-500 text-white',
  龍: 'bg-gradient-to-br from-indigo-500 to-violet-700 text-white',
  草: 'bg-gradient-to-br from-emerald-500 to-green-600 text-white',
  毒: 'bg-gradient-to-br from-purple-500 to-fuchsia-700 text-white',
  水: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white',
};

interface TypeBadgeProps {
  type: PokemonType;
  compact?: boolean;
}

export function TypeBadge({ type, compact = false }: TypeBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap shrink-0 ${
        compact ? 'px-2.5 py-0.5 text-xs' : 'px-3.5 py-1 text-sm'
      } ${TYPE_STYLES[type]}`}
    >
      {type}
    </span>
  );
}
