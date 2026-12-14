import React, { useEffect, useRef, useState } from 'react';
import { toJpeg, toPng } from 'html-to-image';
import {
  BookOpen,
  Download,
  FileDown,
  FileUp,
  RotateCcw,
  CheckCircle2,
  Loader2,
  ScrollText,
  Shield,
  Crown,
  Skull,
  Swords,
  Sparkles,
  DoorOpen,
} from 'lucide-react';
import { CardState, CardType } from './types/cards';
import { createInitialCardState } from './data/presets';
import { CARD_DIMENSIONS, CardRenderer } from './components/cards/CardRenderer';
import { CardForms } from './components/editor/CardForms';
import { IconReferenceModal } from './components/editor/IconReferenceModal';

const CARD_TYPE_TABS: {
  id: CardType;
  short: string;
  tag: string;
  icon: React.ReactNode;
}[] = [
  { id: 'hero', short: 'Herói', tag: 'Hero Mat', icon: <Shield className="w-3.5 h-3.5" /> },
  { id: 'boss', short: 'Chefe', tag: 'Boss Mat', icon: <Crown className="w-3.5 h-3.5" /> },
  { id: 'minion', short: 'Minion', tag: 'Lacaio', icon: <Skull className="w-3.5 h-3.5" /> },
  { id: 'goblin', short: 'Goblin', tag: 'Inimigo', icon: <Swords className="w-3.5 h-3.5" /> },
  { id: 'loot', short: 'Saque', tag: 'Loot / Set', icon: <ScrollText className="w-3.5 h-3.5" /> },
  { id: 'spell', short: 'Magia', tag: 'Spell', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'room', short: 'Sala', tag: 'Masmorra', icon: <DoorOpen className="w-3.5 h-3.5" /> },
];

/** Medieval crossed swords & shield guild crest */
const GuildCrestSvg: React.FC = () => (
  <svg width="42" height="42" viewBox="0 0 48 48" className="shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
    {/* Crossed Swords behind shield */}
    <g stroke="#291708" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M8 6 L13 5 L38 30 L34 34 L9 9 Z" fill="#cfd6de" />
      <path d="M40 6 L35 5 L10 30 L14 34 L39 9 Z" fill="#dce2e8" />
      {/* Hilts */}
      <path d="M31 37 L41 27 L43 29 L33 39 Z" fill="#d49b3d" />
      <path d="M17 37 L7 27 L5 29 L15 39 Z" fill="#d49b3d" />
      <circle cx="40" cy="40" r="2.6" fill="#e8ba62" />
      <circle cx="8" cy="40" r="2.6" fill="#e8ba62" />
    </g>
    {/* Center Crimson & Brass Heater Shield */}
    <path
      d="M24 9 L36 13 L35 26 C34 33 29 38 24 41 C19 38 14 33 13 26 L12 13 Z"
      fill="#8b1e1a"
      stroke="#d9a448"
      strokeWidth="2.5"
    />
    <path
      d="M24 14 L26.5 21 L33 21.5 L27.8 25.5 L29.5 32 L24 28.2 L18.5 32 L20.2 25.5 L15 21.5 L21.5 21 Z"
      fill="#f0c86d"
    />
  </svg>
);

/** Decorative forged brass filigree corner bracket */
const BrassCorner: React.FC<{ pos: 'tl' | 'tr' | 'bl' | 'br' }> = ({ pos }) => {
  const rot =
    pos === 'tr'
      ? 'rotate-90'
      : pos === 'br'
      ? 'rotate-180'
      : pos === 'bl'
      ? '-rotate-90'
      : '';
  const loc =
    pos === 'tl'
      ? 'top-2 left-2'
      : pos === 'tr'
      ? 'top-2 right-2'
      : pos === 'bl'
      ? 'bottom-2 left-2'
      : 'bottom-2 right-2';
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      className={`absolute ${loc} ${rot} pointer-events-none opacity-80`}
    >
      <path
        d="M2 24 L2 2 L24 2"
        fill="none"
        stroke="#d6a04a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="7" cy="7" r="2.2" fill="#f0c975" stroke="#472c0a" strokeWidth="1" />
    </svg>
  );
};

function getActiveCardTitle(state: CardState): string {
  switch (state.type) {
    case 'hero':
      return state.hero.name || 'hero';
    case 'boss':
      return state.boss.name || 'boss';
    case 'minion':
      return state.minion.name || 'minion';
    case 'goblin':
      return state.goblin.name || 'goblin';
    case 'loot':
      return state.loot.name || 'loot';
    case 'spell':
      return state.spell.name || 'spell';
    case 'room':
      return state.room.name || 'room';
  }
}

export default function App() {
  const [state, setState] = useState<CardState>(() => createInitialCardState());
  const [guideOpen, setGuideOpen] = useState(false);
  const [exporting, setExporting] = useState<'png' | 'jpg' | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const exportNodeRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(0.65);

  const dims = CARD_DIMENSIONS[state.type];

  // Auto-fit card preview smoothly into right pane
  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return;
    const recalc = () => {
      const availW = Math.max(240, el.clientWidth - 36);
      const maxH = Math.max(320, window.innerHeight - 270);
      const s = Math.min(availW / dims.width, maxH / dims.height, 1);
      setPreviewScale(s);
    };
    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    window.addEventListener('resize', recalc);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recalc);
    };
  }, [dims.width, dims.height]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleExportImage = async (format: 'png' | 'jpg') => {
    const node = exportNodeRef.current;
    if (!node || exporting) return;
    setExporting(format);
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const opts = {
        width: dims.width,
        height: dims.height,
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: format === 'jpg' ? '#1a1008' : undefined,
      };
      const dataUrl =
        format === 'png'
          ? await toPng(node, opts)
          : await toJpeg(node, { ...opts, quality: 0.95 });

      const slug = getActiveCardTitle(state)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const link = document.createElement('a');
      link.download = `ted-${state.type}-${slug || 'homebrew'}.${format}`;
      link.href = dataUrl;
      link.click();
      showToast(`Carta selada e exportada como ${format.toUpperCase()} em alta resolução!`);
    } catch (err) {
      console.error('Export failed:', err);
      showToast('Erro ao exportar imagem. Tente novamente.');
    } finally {
      setExporting(null);
    }
  };

  const handleReset = () => {
    const fresh = createInitialCardState();
    setState({ ...fresh, type: state.type });
    showToast('Pergaminho restaurado para o modelo padrão.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ted-${state.type}-projeto.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Crônica JSON salva com sucesso!');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.type && parsed.art) {
          setState(parsed);
          showToast('Crônica JSON carregada na mesa!');
        } else {
          showToast('Pergaminho JSON inválido.');
        }
      } catch {
        showToast('Não foi possível ler o arquivo JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Medieval Carved Oak Tavern Header Beam */}
      <header className="guild-beam sticky top-0 z-40">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <GuildCrestSvg />
            <div className="min-w-0">
              <h1 className="font-fantasy text-base sm:text-xl font-black tracking-wider text-[#f7e2b2] drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)] truncate">
                TINY EPIC DUNGEONS{' '}
                <span className="text-[#e0a243] font-bold">— Forja da Guilda</span>
              </h1>
              <p className="text-xs italic text-[#cbb084] hidden sm:block">
                Quadro de criação de cartas Homebrew com a iconografia oficial do jogo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="btn-tavern-leather inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md font-fantasy text-xs font-bold tracking-wide transition-all cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#e6b355]" />
              <span className="hidden sm:inline">Grimório de Ícones</span>
            </button>
            <button
              type="button"
              onClick={() => handleExportImage('png')}
              disabled={exporting !== null}
              className="btn-forged-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-md font-fantasy text-xs font-black tracking-wide transition-all disabled:opacity-60 cursor-pointer"
            >
              {exporting === 'png' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              Baixar PNG
            </button>
          </div>
        </div>
      </header>

      {/* Main Guild Notice Board Split Layout */}
      <main className="flex-1 max-w-[1520px] w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* LEFT COLUMN: Pinned Parchment Notices on the Guild Board */}
        <section className="lg:col-span-5 xl:col-span-5 space-y-4 order-2 lg:order-1 pb-12">
          {/* Reset Scroll Button */}
          <button
            type="button"
            onClick={handleReset}
            className="btn-tavern-leather w-full py-2.5 px-4 rounded-md font-fantasy text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#e6b355]" />
            Restaurar Pergaminho Padrão
          </button>

          {/* Pinned Quest Board: Card Type Selector */}
          <div className="guild-parchment relative rounded-lg px-5 py-4 space-y-3">
            <span className="brass-pin absolute top-2.5 left-2.5" />
            <span className="brass-pin absolute top-2.5 right-2.5" />
            <span className="brass-pin absolute bottom-2.5 left-2.5" />
            <span className="brass-pin absolute bottom-2.5 right-2.5" />

            <div className="flex items-center justify-between border-b border-[#9e7747]/60 pb-2 px-1">
              <span className="font-fantasy text-xs font-black uppercase tracking-widest text-[#5c1d18] flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5 text-[#8c201b]" />
                Escolha o Tipo de Carta
              </span>
              <span className="text-xs font-bold text-[#6e4b25]">
                {dims.width} × {dims.height}px
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {CARD_TYPE_TABS.map((tab) => {
                const active = state.type === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setState((s) => ({ ...s, type: tab.id }))}
                    className={`px-2.5 py-2 rounded-md border-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#8b1e1a] border-[#d69f42] text-[#fdf1d4] shadow-md -translate-y-[1px]'
                        : 'bg-[#f7ecd6] border-[#a88354] text-[#2e1a0c] hover:bg-[#efe0be] hover:border-[#785227]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-fantasy text-xs font-bold leading-tight">
                      <span className={active ? 'text-[#f2c86e]' : 'text-[#85461b]'}>
                        {tab.icon}
                      </span>
                      {tab.short}
                    </div>
                    <div
                      className={`text-[11px] italic leading-tight mt-0.5 ${
                        active ? 'text-[#ebd2a4]' : 'text-[#6c4c2a]'
                      }`}
                    >
                      {tab.tag}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Pinned Parchment Form Accordions */}
          <CardForms state={state} onChange={setState} />

          {/* Bottom Guild Archive (JSON Import / Export) */}
          <div className="guild-parchment relative rounded-lg p-3.5 flex flex-wrap gap-2.5">
            <span className="brass-pin absolute top-2 left-2" />
            <span className="brass-pin absolute top-2 right-2" />
            <button
              type="button"
              onClick={handleExportJson}
              className="btn-tavern-leather flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-md font-fantasy text-xs font-bold tracking-wide transition-all cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-[#e8b85c]" />
              Salvar Projeto (JSON)
            </button>
            <label className="btn-tavern-leather flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-md font-fantasy text-xs font-bold tracking-wide transition-all cursor-pointer">
              <FileUp className="w-3.5 h-3.5 text-[#a4d68c]" />
              Abrir Projeto (JSON)
              <input
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />
            </label>
          </div>
        </section>

        {/* RIGHT COLUMN: Sticky Framed Guild Display Easel + Wax Seal Export Buttons */}
        <section className="lg:col-span-7 xl:col-span-7 lg:sticky lg:top-[82px] order-1 lg:order-2 flex flex-col items-center gap-4">
          <div
            ref={previewContainerRef}
            className="guild-display-frame relative w-full rounded-xl p-5 sm:p-7 flex flex-col items-center justify-center min-h-[400px]"
          >
            <BrassCorner pos="tl" />
            <BrassCorner pos="tr" />
            <BrassCorner pos="bl" />
            <BrassCorner pos="br" />

            <div className="w-full flex items-center justify-between mb-4 px-2 border-b border-[#8a622e]/40 pb-2">
              <span className="font-fantasy text-xs font-bold tracking-wider text-[#e8c682] flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-[#d69c3e]" />
                Mesa de Criação — <span className="text-[#fdf0cf]">{dims.label}</span>
              </span>
              <span className="text-xs italic text-[#b89b6e]">
                Escala {Math.round(previewScale * 100)}% • Forja {dims.width * 2}×{dims.height * 2}px
              </span>
            </div>

            {/* Scaled Preview Stage */}
            <div
              className="relative flex items-center justify-center overflow-visible drop-shadow-[0_14px_28px_rgba(0,0,0,0.8)]"
              style={{
                width: Math.round(dims.width * previewScale),
                height: Math.round(dims.height * previewScale),
              }}
            >
              <div
                style={{
                  width: dims.width,
                  height: dims.height,
                  transform: `scale(${previewScale})`,
                  transformOrigin: 'top left',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
              >
                {/* Exact unscaled card node captured by html-to-image */}
                <div ref={exportNodeRef} style={{ width: dims.width, height: dims.height }}>
                  <CardRenderer state={state} />
                </div>
              </div>
            </div>
          </div>

          {/* Forged Crimson & Gold Export Action Bar */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => handleExportImage('png')}
              disabled={exporting !== null}
              className="btn-wax-crimson py-3.5 px-5 rounded-lg font-fantasy font-bold text-sm tracking-wider flex items-center justify-center gap-2.5 transition-all disabled:opacity-60 cursor-pointer"
            >
              {exporting === 'png' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4 text-[#f2c86e]" />
              )}
              Salvar Carta como PNG (Alta Resolução)
            </button>
            <button
              type="button"
              onClick={() => handleExportImage('jpg')}
              disabled={exporting !== null}
              className="btn-tavern-leather py-3.5 px-5 rounded-lg font-fantasy font-bold text-sm tracking-wider flex items-center justify-center gap-2.5 transition-all disabled:opacity-60 cursor-pointer"
            >
              {exporting === 'jpg' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4 text-[#e8b85c]" />
              )}
              Salvar Carta como JPG
            </button>
          </div>
        </section>
      </main>

      {/* Wax-Seal Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#2b170b] border-2 border-[#d49e48] text-[#fae8c0] font-fantasy text-xs font-bold tracking-wide shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#e8b85c] shrink-0" />
          {toast}
        </div>
      )}

      {/* Official Icon Reference Grimoire Modal */}
      <IconReferenceModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
