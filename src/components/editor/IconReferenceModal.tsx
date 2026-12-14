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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="guild-parchment relative w-full max-w-4xl max-h-[86vh] rounded-xl flex flex-col overflow-hidden border-[3px] border-[#6b4319]">
        {/* Header leather strip */}
        <div className="guild-beam flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-md bg-[#8f201b] border border-[#d69f42] flex items-center justify-center text-[#fbe9c0] shadow">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-fantasy text-base font-bold text-[#f6dfaa] tracking-wide">
                Grimório Oficial de Iconografia
              </h2>
              <p className="text-xs italic text-[#cbb186]">
                Todas as {OFFICIAL_ICONS.length} runas e ícones de Tiny Epic Dungeons
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-md bg-[#3c2312] hover:bg-[#523018] text-[#e6c78c] border border-[#805a2c] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-[#a88250] bg-[#e2cba0] flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCat('all')}
            className={`px-3 py-1 rounded font-fantasy text-xs font-bold border cursor-pointer transition-colors ${
              cat === 'all'
                ? 'bg-[#8f201b] text-[#fdf0cf] border-[#4e100d]'
                : 'bg-[#f6ebd4] text-[#3a2210] border-[#9e794c] hover:bg-[#eddcb8]'
            }`}
          >
            Todos ({OFFICIAL_ICONS.length})
          </button>
          {ICON_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3 py-1 rounded font-fantasy text-xs font-bold border cursor-pointer transition-colors ${
                cat === c.id
                  ? 'bg-[#8f201b] text-[#fdf0cf] border-[#4e100d]'
                  : 'bg-[#f6ebd4] text-[#3a2210] border-[#9e794c] hover:bg-[#eddcb8]'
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
              className="flex items-center gap-3 p-2.5 rounded-md bg-[#f7edd6] border border-[#a98456] shadow-sm"
            >
              <div className="w-11 h-11 rounded bg-[#2a190d] border border-[#7c562a] flex items-center justify-center shrink-0 p-1">
                <img
                  src={icon.src}
                  alt={icon.label}
                  className="max-h-9 max-w-9 object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#2b170a] truncate">
                  {icon.label}
                </div>
                <div className="text-xs italic text-[#5e3e20] leading-tight line-clamp-2">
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
