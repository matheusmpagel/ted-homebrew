import React, { useEffect, useRef, useState } from 'react';
import { toJpeg, toPng } from 'html-to-image';
import {
  BookOpen,
  Download,
  FileDown,
  FileUp,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { CardState, CardType } from './types/cards';
import { createInitialCardState } from './data/presets';
import { CARD_DIMENSIONS, CardRenderer } from './components/cards/CardRenderer';
import { CardForms } from './components/editor/CardForms';
import { IconReferenceModal } from './components/editor/IconReferenceModal';

const CARD_TYPE_TABS: { id: CardType; short: string; tag: string }[] = [
  { id: 'hero', short: 'Herói', tag: 'Hero Mat' },
  { id: 'boss', short: 'Chefe', tag: 'Boss Mat' },
  { id: 'minion', short: 'Minion', tag: 'Lacaio' },
  { id: 'goblin', short: 'Goblin', tag: 'Inimigo' },
  { id: 'loot', short: 'Saque', tag: 'Loot / Set' },
  { id: 'spell', short: 'Magia', tag: 'Spell' },
  { id: 'room', short: 'Sala', tag: 'Masmorra' },
];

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
      const availW = Math.max(240, el.clientWidth - 24);
      const maxH = Math.max(320, window.innerHeight - 250);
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
    setTimeout(() => setToast(null), 3000);
  };

  const handleExportImage = async (format: 'png' | 'jpg') => {
    const node = exportNodeRef.current;
    if (!node || exporting) return;
    setExporting(format);
    try {
      // Ensure webfonts are loaded before rasterizing
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const opts = {
        width: dims.width,
        height: dims.height,
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: format === 'jpg' ? '#0e1117' : undefined,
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
      showToast(`Carta exportada como ${format.toUpperCase()} em alta resolução!`);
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
    showToast('Campos restaurados para o modelo padrão.');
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
    showToast('Projeto JSON exportado!');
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
          showToast('Projeto JSON importado com sucesso!');
        } else {
          showToast('Arquivo JSON inválido.');
        }
      } catch {
        showToast('Não foi possível ler o arquivo JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#0b0e14] text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0e121a]/95 backdrop-blur-md">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center shadow-lg shadow-amber-900/30 shrink-0">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
                Tiny Epic Dungeons{' '}
                <span className="text-amber-400">Homebrew Card Maker</span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Crie cartas idênticas às oficiais usando a iconografia do jogo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Guia de Ícones</span>
            </button>
            <button
              type="button"
              onClick={() => handleExportImage('png')}
              disabled={exporting !== null}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md shadow-amber-500/20 transition-colors disabled:opacity-60 cursor-pointer"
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

      {/* Main Split Workspace (PokeCardMaker Layout) */}
      <main className="flex-1 max-w-[1520px] w-full mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Controls & Form Accordions */}
        <section className="lg:col-span-5 xl:col-span-5 space-y-3.5 order-2 lg:order-1 pb-12">
          {/* Top Reset Pill (inspired by PokeCardMaker's "Limpar tudo") */}
          <button
            type="button"
            onClick={handleReset}
            className="w-full py-2 px-4 rounded-xl bg-[#151a24] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            Restaurar modelo padrão
          </button>

          {/* Card Type Selector */}
          <div className="rounded-xl border border-slate-800 bg-[#151a24] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Tipo de Carta
              </span>
              <span className="text-[11px] text-amber-400/90 font-medium">
                {dims.width} × {dims.height}px
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              {CARD_TYPE_TABS.map((tab) => {
                const active = state.type === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setState((s) => ({ ...s, type: tab.id }))}
                    className={`px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-500/15 border-amber-400 text-amber-200 shadow-sm shadow-amber-500/10'
                        : 'bg-[#0d1118] border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight">{tab.short}</div>
                    <div className="text-[10px] text-slate-400 leading-tight mt-0.5">
                      {tab.tag}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Card Form Accordions */}
          <CardForms state={state} onChange={setState} />

          {/* Bottom Import / Export JSON Bar */}
          <div className="rounded-xl border border-slate-800 bg-[#151a24] p-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-sky-400" />
              Exportar JSON
            </button>
            <label className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer">
              <FileUp className="w-3.5 h-3.5 text-emerald-400" />
              Importar JSON
              <input
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />
            </label>
          </div>
        </section>

        {/* RIGHT COLUMN: Sticky Live Card Preview + Export Actions */}
        <section className="lg:col-span-7 xl:col-span-7 lg:sticky lg:top-[76px] order-1 lg:order-2 flex flex-col items-center gap-4">
          <div
            ref={previewContainerRef}
            className="w-full rounded-2xl border border-slate-800/90 bg-[radial-gradient(ellipse_at_top,#1b2232_0%,#0d1118_70%)] p-4 sm:p-6 flex flex-col items-center justify-center min-h-[380px] shadow-inner"
          >
            <div className="w-full flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-semibold text-slate-400">
                Pré-visualização ao vivo — <strong className="text-slate-200">{dims.label}</strong>
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                Escala {Math.round(previewScale * 100)}% • Exporta {dims.width * 2}×{dims.height * 2}px
              </span>
            </div>

            {/* Scaled Preview Stage */}
            <div
              className="relative flex items-center justify-center overflow-visible"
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
                {/* Exact unscaled node captured by html-to-image */}
                <div ref={exportNodeRef} style={{ width: dims.width, height: dims.height }}>
                  <CardRenderer state={state} />
                </div>
              </div>
            </div>
          </div>

          {/* Prominent Download / Export Action Bar */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleExportImage('png')}
              disabled={exporting !== null}
              className="py-3 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-900/30 transition-all disabled:opacity-60 cursor-pointer"
            >
              {exporting === 'png' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              Salvar Carta como PNG (Alta Resolução)
            </button>
            <button
              type="button"
              onClick={() => handleExportImage('jpg')}
              disabled={exporting !== null}
              className="py-3 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60 cursor-pointer"
            >
              {exporting === 'jpg' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4 text-amber-400" />
              )}
              Salvar Carta como JPG
            </button>
          </div>
        </section>
      </main>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/95 border border-emerald-500/40 text-emerald-200 text-xs font-semibold shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          {toast}
        </div>
      )}

      {/* Official Icon Reference Modal */}
      <IconReferenceModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
