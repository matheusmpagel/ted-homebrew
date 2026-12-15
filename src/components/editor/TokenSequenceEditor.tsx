import React, { useState } from 'react';
import { Plus, Trash2, ArrowLeft, ArrowRight, X, Sparkles } from 'lucide-react';
import { EffectToken, TokenStyle } from '../../types/cards';
import {
  ICON_CATEGORIES,
  ICON_MAP,
  OFFICIAL_ICONS,
  QUICK_PRESETS,
  makeToken,
} from '../../data/icons';
import { CardGlyph } from '../cards/CardPrimitives';

interface Props {
  label: string;
  tokens: EffectToken[];
  onChange: (next: EffectToken[]) => void;
}

const STYLE_OPTIONS: { value: TokenStyle; label: string; preview: string }[] = [
  { value: 'grey-box', label: 'Mod Herói (Cinza)', preview: 'bg-neutral-500 text-white' },
  { value: 'orange-box', label: 'Mod Inimigo (Laranja)', preview: 'bg-amber-600 text-white' },
  { value: 'white', label: 'Branco', preview: 'bg-[#2c1c10] text-white' },
  { value: 'black', label: 'Preto', preview: 'bg-[#f6ebd4] text-black' },
  { value: 'red', label: 'Vermelho', preview: 'bg-[#f6ebd4] text-red-700' },
  { value: 'gold', label: 'Dourado', preview: 'bg-[#f6ebd4] text-amber-800' },
  { value: 'green', label: 'Verde', preview: 'bg-[#f6ebd4] text-emerald-800' },
];

export const TokenSequenceEditor: React.FC<Props> = ({
  label,
  tokens,
  onChange,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [tab, setTab] = useState<'quick' | 'icons' | 'text'>('quick');
  const [iconCat, setIconCat] = useState<string>('heroic_actions');
  const [customVal, setCustomVal] = useState('+1');
  const [customStyle, setCustomStyle] = useState<TokenStyle>('grey-box');

  const removeAt = (idx: number) => {
    onChange(tokens.filter((_, i) => i !== idx));
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= tokens.length) return;
    const copy = [...tokens];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const addPreset = (items: Omit<EffectToken, 'id'>[]) => {
    const created = items.map((i) => makeToken(i.kind, i.value, i.style));
    onChange([...tokens, ...created]);
  };

  const addIcon = (iconId: string) => {
    onChange([...tokens, makeToken('icon', iconId)]);
  };

  const addCustomText = () => {
    if (!customVal.trim()) return;
    onChange([...tokens, makeToken('text', customVal.trim(), customStyle)]);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-bold text-[#3b2210] leading-snug">{label}</label>
        <div className="flex items-center gap-2 shrink-0">
          {tokens.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="px-2 py-1 text-xs font-semibold text-[#7a3b20] hover:text-[#a61c1c] transition-colors cursor-pointer touch-manipulation"
              title="Limpar ícones"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-2.5 sm:py-1 rounded bg-[#3b2212] hover:bg-[#523018] active:bg-[#663d1f] text-[#f2cb79] border border-[#8f6632] text-xs font-semibold shadow-sm transition-colors cursor-pointer touch-manipulation"
          >
            {pickerOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {pickerOpen ? 'Fechar' : 'Ícone / Valor'}
          </button>
        </div>
      </div>

      {/* Current token chips on recessed parchment tray */}
      <div className="min-h-[46px] p-2 sm:p-1.5 rounded-md bg-[#f7edd6] border border-[#a58152] shadow-[inset_0_1px_4px_rgba(68,42,14,0.18)] flex flex-wrap items-center gap-1.5">
        {tokens.length === 0 ? (
          <span className="text-xs italic text-[#7a5b39] px-1">
            Vazio — toque em &ldquo;+ Ícone / Valor&rdquo; para gravar runas e efeitos
          </span>
        ) : (
          tokens.map((tok, idx) => (
            <div
              key={tok.id}
              className="inline-flex items-center gap-0.5 sm:gap-1 pl-2 pr-1 py-1 rounded bg-[#2d1b0f] border border-[#7c562a] text-xs shadow-sm"
            >
              {tok.kind === 'icon' && ICON_MAP[tok.value] ? (
                <img
                  src={ICON_MAP[tok.value].src}
                  alt={ICON_MAP[tok.value].label}
                  className="h-5 w-auto object-contain mr-0.5"
                />
              ) : tok.kind === 'glyph' ? (
                <CardGlyph glyph={tok.value} size={20} />
              ) : (
                <span className="font-mono font-bold text-[#f7e7c4] px-1">
                  {tok.value}
                </span>
              )}
              <button
                type="button"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                className="p-1.5 sm:p-1 rounded text-[#a5865c] hover:text-[#f8e6be] hover:bg-white/10 disabled:opacity-25 cursor-pointer touch-manipulation"
                title="Mover para esquerda"
                aria-label="Mover para esquerda"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
              </button>
              <button
                type="button"
                onClick={() => move(idx, 1)}
                disabled={idx === tokens.length - 1}
                className="p-1.5 sm:p-1 rounded text-[#a5865c] hover:text-[#f8e6be] hover:bg-white/10 disabled:opacity-25 cursor-pointer touch-manipulation"
                title="Mover para direita"
                aria-label="Mover para direita"
              >
                <ArrowRight className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
              </button>
              <button
                type="button"
                onClick={() => removeAt(idx)}
                className="p-1.5 sm:p-1 rounded text-[#c28e62] hover:text-rose-400 hover:bg-white/10 cursor-pointer touch-manipulation"
                title="Remover"
                aria-label="Remover"
              >
                <Trash2 className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Inline Leather & Brass Rune Picker Panel */}
      {pickerOpen && (
        <div className="p-2.5 sm:p-3 rounded-lg bg-[#24150b] border-2 border-[#946a34] space-y-2.5 shadow-xl text-[#f3e3c2]">
          <div className="flex flex-wrap gap-1.5 border-b border-[#5e3d1c] pb-2">
            {(
              [
                ['quick', 'Atalhos'],
                ['icons', 'Ícones Oficiais'],
                ['text', 'Número / Mod'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`px-3 py-1.5 sm:px-2.5 sm:py-1 rounded text-xs font-fantasy font-bold transition-colors cursor-pointer touch-manipulation ${
                  tab === k
                    ? 'bg-[#c99238] text-[#1e1005]'
                    : 'bg-[#382212] text-[#e0c79a] hover:bg-[#4a2e19]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {tab === 'quick' && (
            <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto pr-1">
              {QUICK_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => addPreset(p.tokens)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-2 sm:py-1 rounded bg-[#362011] hover:bg-[#4c2e19] active:bg-[#5c381f] border border-[#7c562a] text-xs font-semibold text-[#f4e4c1] transition-colors cursor-pointer touch-manipulation"
                >
                  <Sparkles className="w-3 h-3 text-[#e6b355]" />
                  {p.label}
                </button>
              ))}
            </div>
          )}

          {tab === 'icons' && (
            <div className="space-y-2">
              <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {ICON_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setIconCat(c.id)}
                    className={`shrink-0 px-2.5 py-1.5 sm:px-2 sm:py-0.5 rounded text-xs sm:text-[11px] font-semibold cursor-pointer touch-manipulation ${
                      iconCat === c.id
                        ? 'bg-[#94211b] text-[#fdecc8] border border-[#d49a43]'
                        : 'bg-[#362011] text-[#d4bc92] hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 max-h-56 overflow-y-auto pr-1">
                {OFFICIAL_ICONS.filter((i) => i.category === iconCat).map((ic) => (
                  <button
                    key={ic.id}
                    type="button"
                    onClick={() => addIcon(ic.id)}
                    title={`${ic.label}: ${ic.description}`}
                    className="flex flex-col items-center justify-center gap-1 p-2 sm:p-1.5 rounded bg-[#352012] hover:bg-[#4c2f1b] active:bg-[#5e3a21] border border-[#724e26] transition-colors cursor-pointer touch-manipulation"
                  >
                    <img
                      src={ic.src}
                      alt={ic.label}
                      className="h-7 w-auto object-contain"
                    />
                    <span className="text-[11px] sm:text-[10px] text-[#f0dec0] text-center leading-tight line-clamp-2">
                      {ic.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'text' && (
            <div className="space-y-2.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customVal}
                  onChange={(e) => setCustomVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomText();
                    }
                  }}
                  placeholder="+1, -2, 3, /"
                  className="flex-1 min-w-0 px-3 py-2 sm:py-1.5 rounded bg-[#f7edd6] border border-[#967042] text-base sm:text-sm font-bold text-[#241409] focus:outline-none focus:border-[#d49c42]"
                />
                <button
                  type="button"
                  onClick={addCustomText}
                  className="btn-forged-gold px-4 py-2 sm:px-3 sm:py-1.5 rounded font-fantasy font-bold text-xs cursor-pointer touch-manipulation shrink-0"
                >
                  Gravar
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCustomStyle(opt.value)}
                    className={`px-2.5 py-1.5 sm:px-2 sm:py-1 rounded text-xs sm:text-[11px] font-semibold border cursor-pointer touch-manipulation ${
                      customStyle === opt.value
                        ? 'border-[#f0bd5e] ring-2 ring-[#f0bd5e]/60'
                        : 'border-[#6b4b25] opacity-80 hover:opacity-100'
                    } ${opt.preview}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
