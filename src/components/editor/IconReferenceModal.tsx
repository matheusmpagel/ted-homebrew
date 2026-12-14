import React, { useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { ICON_CATEGORIES, OFFICIAL_ICONS } from '../../data/icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const IconReferenceModal: React.FC<Props> = ({ open, onClose }) => {
  const [cat, setCat] = useState<string>('all');

  if (!open) return null;

  const list =
    cat === 'all'
      ? OFFICIAL_ICONS
      : OFFICIAL_ICONS.filter((i) => i.category === cat);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-4xl max-h-[86vh] rounded-2xl border border-slate-700 bg-[#131822] shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-base font-bold text-slate-100">
                Guia Oficial de Iconografia — Tiny Epic Dungeons
              </h2>
              <p className="text-xs text-slate-400">
                Todos os {OFFICIAL_ICONS.length} ícones oficiais disponíveis no criador
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-800 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCat('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
              cat === 'all'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Todos ({OFFICIAL_ICONS.length})
          </button>
          {ICON_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                cat === c.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {list.map((icon) => (
            <div
              key={icon.id}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#0d1118] border border-slate-800"
            >
              <div className="w-11 h-11 rounded-lg bg-slate-800/80 flex items-center justify-center shrink-0 p-1">
                <img
                  src={icon.src}
                  alt={icon.label}
                  className="max-h-9 max-w-9 object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-100 truncate">
                  {icon.label}
                </div>
                <div className="text-[11px] text-slate-400 leading-tight line-clamp-2">
                  {icon.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
