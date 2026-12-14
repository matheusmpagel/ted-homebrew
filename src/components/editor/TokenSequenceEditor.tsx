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
  { value: 'white', label: 'Branco', preview: 'bg-slate-800 text-white' },
  { value: 'black', label: 'Preto', preview: 'bg-slate-200 text-black' },
  { value: 'red', label: 'Vermelho', preview: 'bg-slate-200 text-red-700' },
  { value: 'gold', label: 'Dourado', preview: 'bg-slate-200 text-amber-700' },
  { value: 'green', label: 'Verde', preview: 'bg-slate-200 text-emerald-700' },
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
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-300">{label}</label>
        <div className="flex items-center gap-1.5">
          {tokens.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Limpar ícones"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors cursor-pointer"
          >
            {pickerOpen ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
            {pickerOpen ? 'Fechar' : 'Ícone / Valor'}
          </button>
        </div>
      </div>

      {/* Current token chips */}
      <div className="min-h-[42px] p-1.5 rounded-lg bg-[#0d1118] border border-slate-800 flex flex-wrap items-center gap-1.5">
        {tokens.length === 0 ? (
          <span className="text-[11px] text-slate-500 px-1.5">
            Vazio — clique em "+ Ícone / Valor" para montar o efeito
          </span>
        ) : (
          tokens.map((tok, idx) => (
            <div
              key={tok.id}
              className="group inline-flex items-center gap-1 px-1.5 py-1 rounded-md bg-slate-800/90 border border-slate-700/80 text-xs"
            >
              {tok.kind === 'icon' && ICON_MAP[tok.value] ? (
                <img
                  src={ICON_MAP[tok.value].src}
                  alt={ICON_MAP[tok.value].label}
                  className="h-5 w-auto object-contain"
                />
              ) : tok.kind === 'glyph' ? (
                <CardGlyph glyph={tok.value} size={20} />
              ) : (
                <span className="font-mono font-bold text-slate-100 px-1">
                  {tok.value}
                </span>
              )}
              <button
                type="button"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                className="text-slate-500 hover:text-slate-200 disabled:opacity-25 cursor-pointer"
                title="Mover para esquerda"
              >
                <ArrowLeft className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => move(idx, 1)}
                disabled={idx === tokens.length - 1}
                className="text-slate-500 hover:text-slate-200 disabled:opacity-25 cursor-pointer"
                title="Mover para direita"
              >
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => removeAt(idx)}
                className="text-slate-400 hover:text-rose-400 cursor-pointer"
                title="Remover"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Inline Picker Panel */}
      {pickerOpen && (
        <div className="p-2.5 rounded-lg bg-[#101520] border border-amber-500/35 space-y-2.5 shadow-lg">
          <div className="flex gap-1 border-b border-slate-800 pb-2">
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
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  tab === k
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {tab === 'quick' && (
            <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
              {QUICK_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => addPreset(p.tokens)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-200 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                  {p.label}
                </button>
              ))}
            </div>
          )}

          {tab === 'icons' && (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1">
                {ICON_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setIconCat(c.id)}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium cursor-pointer ${
                      iconCat === c.id
                        ? 'bg-sky-500/25 text-sky-300 border border-sky-500/40'
                        : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {OFFICIAL_ICONS.filter((i) => i.category === iconCat).map((ic) => (
                  <button
                    key={ic.id}
                    type="button"
                    onClick={() => addIcon(ic.id)}
                    title={`${ic.label}: ${ic.description}`}
                    className="flex flex-col items-center justify-center gap-1 p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/70 transition-colors cursor-pointer"
                  >
                    <img
                      src={ic.src}
                      alt={ic.label}
                      className="h-7 w-auto object-contain"
                    />
                    <span className="text-[9px] text-slate-300 text-center leading-tight line-clamp-2">
                      {ic.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'text' && (
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customVal}
                  onChange={(e) => setCustomVal(e.target.value)}
                  placeholder="+1, -2, 3, /"
                  className="flex-1 px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={addCustomText}
                  className="px-3 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs cursor-pointer"
                >
                  Adicionar
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCustomStyle(opt.value)}
                    className={`px-2 py-1 rounded text-[10px] font-semibold border cursor-pointer ${
                      customStyle === opt.value
                        ? 'border-amber-400 ring-1 ring-amber-400'
                        : 'border-slate-700 opacity-75 hover:opacity-100'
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
