import React, { useEffect, useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { ICON_CATEGORIES, OFFICIAL_ICONS } from '../../data/icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const IconReferenceModal: React.FC<Props> = ({ open, onClose }) => {
  const [cat, setCat] = useState<string>('all');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const list =
    cat === 'all'
      ? OFFICIAL_ICONS
      : OFFICIAL_ICONS.filter((i) => i.category === cat);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Grimório Oficial de Iconografia"
    >
      <div className="guild-parchment relative w-full max-w-4xl max-h-[92dvh] sm:max-h-[86vh] rounded-xl flex flex-col overflow-hidden border-[3px] border-[#6b4319]">
        {/* Header leather strip */}
        <div className="guild-beam shrink-0 flex items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#8f201b] border border-[#d69f42] flex items-center justify-center text-[#fbe9c0] shadow shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-fantasy text-sm sm:text-base font-bold text-[#f6dfaa] tracking-wide leading-tight">
                Grimório Oficial de Iconografia
              </h2>
              <p className="text-xs italic text-[#cbb186] truncate">
                Todas as {OFFICIAL_ICONS.length} runas e ícones de Tiny Epic Dungeons
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar grimório"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md bg-[#3c2312] hover:bg-[#523018] text-[#e6c78c] border border-[#805a2c] cursor-pointer touch-manipulation shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="shrink-0 px-3 sm:px-5 py-2.5 sm:py-3 border-b border-[#a88250] bg-[#e2cba0] flex items-center overflow-x-auto sm:flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCat('all')}
            className={`shrink-0 px-3 py-1.5 sm:py-1 rounded font-fantasy text-xs font-bold border cursor-pointer transition-colors touch-manipulation whitespace-nowrap ${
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
              className={`shrink-0 px-3 py-1.5 sm:py-1 rounded font-fantasy text-xs font-bold border cursor-pointer transition-colors touch-manipulation whitespace-nowrap ${
                cat === c.id
                  ? 'bg-[#8f201b] text-[#fdf0cf] border-[#4e100d]'
                  : 'bg-[#f6ebd4] text-[#3a2210] border-[#9e794c] hover:bg-[#eddcb8]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex-1 min-h-0 p-3 sm:p-5 overflow-y-auto grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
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
