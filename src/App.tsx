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
  FlaskConical,
  DoorOpen,
  Pin,
  PinOff,
  Eye,
  Layers,
  Hammer,
  BookMarked,
} from 'lucide-react';
import { CardState, CardType } from './types/cards';
import { createInitialCardState } from './data/presets';
import { CARD_DIMENSIONS, CardRenderer } from './components/cards/CardRenderer';
import { CardForms } from './components/editor/CardForms';
import { CardBacksGallery } from './components/editor/CardBacksGallery';
import { RulesGuide } from './components/editor/RulesGuide';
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
  { id: 'potion', short: 'Poção', tag: 'Potion', icon: <FlaskConical className="w-3.5 h-3.5" /> },
  { id: 'room', short: 'Sala', tag: 'Masmorra', icon: <DoorOpen className="w-3.5 h-3.5" /> },
];

/** Medieval crossed swords & shield guild crest */
const GuildCrestSvg: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-8 h-8 sm:w-[42px] sm:h-[42px] shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
  >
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
    case 'potion':
      return state.potion.name || 'potion';
    case 'room':
      return state.room.name || 'room';
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<'forge' | 'backs' | 'rules'>('forge');
  const [state, setState] = useState<CardState>(() => createInitialCardState());
  const [guideOpen, setGuideOpen] = useState(false);
  const [exporting, setExporting] = useState<'png' | 'jpg' | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [mobilePinned, setMobilePinned] = useState(false);
  const [previewOutOfView, setPreviewOutOfView] = useState(false);

  const previewSectionRef = useRef<HTMLElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const exportNodeRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(0.5);

  const dims = CARD_DIMENSIONS[state.type];

  // Auto-fit card preview smoothly into preview container (mobile + desktop)
  useEffect(() => {
    if (activeSection !== 'forge') return;
    const el = previewContainerRef.current;
    if (!el) return;
    const recalc = () => {
      const styles = window.getComputedStyle(el);
      const padX =
        (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
      const availW = Math.max(160, el.clientWidth - padX - 4);
      const isDesktop = window.innerWidth >= 1024;
      const maxH = isDesktop
        ? Math.max(320, window.innerHeight - 270)
        : mobilePinned
        ? Math.max(150, Math.min(230, window.innerHeight * 0.28))
        : Math.max(220, Math.min(460, window.innerHeight * 0.56));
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
  }, [dims.width, dims.height, mobilePinned, activeSection]);

  // Track when mobile preview is scrolled out of view to show quick "Ver Carta" button
  useEffect(() => {
    if (activeSection !== 'forge') {
      setPreviewOutOfView(false);
      return;
    }
    const target = previewSectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setPreviewOutOfView(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [activeSection]);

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
          const defaults = createInitialCardState();
          setState({
            ...defaults,
            ...parsed,
            art: { ...defaults.art, ...parsed.art },
            potion: parsed.potion ? { ...defaults.potion, ...parsed.potion } : defaults.potion,
          });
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
        <div className="max-w-[1520px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <GuildCrestSvg />
            <div className="min-w-0">
              <h1 className="font-fantasy text-sm sm:text-xl font-black tracking-wider text-[#f7e2b2] drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)] truncate">
                TINY EPIC DUNGEONS
                <span className="hidden sm:inline text-[#e0a243] font-bold">
                  {' '}
                  — Forja da Guilda
                </span>
              </h1>
              <p className="text-[11px] sm:text-xs italic text-[#cbb084] truncate">
                <span className="sm:hidden">Forja da Guilda • Homebrew</span>
                <span className="hidden sm:inline">
                  Quadro de criação de cartas Homebrew com a iconografia oficial do jogo
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label="Grimório de Ícones"
              className="btn-tavern-leather inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 sm:px-3.5 py-2 rounded-md font-fantasy text-xs font-bold tracking-wide transition-all cursor-pointer touch-manipulation"
            >
              <BookOpen className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#e6b355]" />
              <span className="hidden sm:inline">Grimório de Ícones</span>
            </button>
            {activeSection === 'forge' && (
              <button
                type="button"
                onClick={() => handleExportImage('png')}
                disabled={exporting !== null}
                className="btn-forged-gold inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 sm:px-4 py-2 rounded-md font-fantasy text-xs font-black tracking-wide transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
              >
                {exporting === 'png' ? (
                  <Loader2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 animate-spin" />
                ) : (
                  <Download className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                )}
                <span className="sm:hidden">PNG</span>
                <span className="hidden sm:inline">Baixar PNG</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Primary Guild Navigation Tabs: Forja de Cartas | Versos das Cartas | Guia de Regras */}
      <nav
        aria-label="Seções do site"
        className="max-w-[1520px] w-full mx-auto px-3 sm:px-6 pt-3.5 sm:pt-4"
      >
        <div className="grid grid-cols-3 sm:inline-flex gap-1.5 sm:gap-2 p-1.5 rounded-lg bg-[#211309]/90 border-2 border-[#7d5827] shadow-[0_4px_14px_rgba(0,0,0,0.6)]">
          <button
            type="button"
            onClick={() => {
              setActiveSection('forge');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Forja de Cartas"
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2.5 sm:py-2 rounded-md font-fantasy text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer touch-manipulation ${
              activeSection === 'forge'
                ? 'bg-[#8b1e1a] border border-[#d69f42] text-[#fdf1d4] shadow-md'
                : 'text-[#d8be92] hover:text-[#fdf1d4] hover:bg-[#362011]/80 border border-transparent'
            }`}
          >
            <Hammer
              className={`w-4 h-4 shrink-0 ${
                activeSection === 'forge' ? 'text-[#f2c86e]' : 'text-[#c2944a]'
              }`}
            />
            <span className="sm:hidden">Forja</span>
            <span className="hidden sm:inline">Forja de Cartas</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveSection('backs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Versos das Cartas"
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2.5 sm:py-2 rounded-md font-fantasy text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer touch-manipulation ${
              activeSection === 'backs'
                ? 'bg-[#8b1e1a] border border-[#d69f42] text-[#fdf1d4] shadow-md'
                : 'text-[#d8be92] hover:text-[#fdf1d4] hover:bg-[#362011]/80 border border-transparent'
            }`}
          >
            <Layers
              className={`w-4 h-4 shrink-0 ${
                activeSection === 'backs' ? 'text-[#f2c86e]' : 'text-[#c2944a]'
              }`}
            />
            <span className="sm:hidden">Versos</span>
            <span className="hidden sm:inline">Versos das Cartas</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveSection('rules');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Guia de Regras"
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2.5 sm:py-2 rounded-md font-fantasy text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer touch-manipulation ${
              activeSection === 'rules'
                ? 'bg-[#8b1e1a] border border-[#d69f42] text-[#fdf1d4] shadow-md'
                : 'text-[#d8be92] hover:text-[#fdf1d4] hover:bg-[#362011]/80 border border-transparent'
            }`}
          >
            <BookMarked
              className={`w-4 h-4 shrink-0 ${
                activeSection === 'rules' ? 'text-[#f2c86e]' : 'text-[#c2944a]'
              }`}
            />
            <span className="sm:hidden">Regras</span>
            <span className="hidden sm:inline">Guia de Regras</span>
          </button>
        </div>
      </nav>

      {activeSection === 'backs' ? (
        <main className="flex-1 max-w-[1520px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-5">
          <CardBacksGallery onToast={showToast} />
        </main>
      ) : activeSection === 'rules' ? (
        <main className="flex-1 max-w-[1520px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-5">
          <RulesGuide onOpenIconGrimoire={() => setGuideOpen(true)} />
        </main>
      ) : (
        /* Main Guild Notice Board Split Layout */
        <main className="flex-1 max-w-[1520px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
        {/* LEFT COLUMN: Pinned Parchment Notices on the Guild Board */}
        <section className="lg:col-span-5 xl:col-span-5 space-y-3.5 sm:space-y-4 order-2 lg:order-1 pb-16 lg:pb-12">
          {/* Reset Scroll Button */}
          <button
            type="button"
            onClick={handleReset}
            className="btn-tavern-leather w-full py-3 sm:py-2.5 px-4 rounded-md font-fantasy text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#e6b355]" />
            Restaurar Pergaminho Padrão
          </button>

          {/* Pinned Quest Board: Card Type Selector */}
          <div className="guild-parchment relative rounded-lg px-3.5 sm:px-5 py-4 space-y-3">
            <span className="brass-pin absolute top-2 left-2 sm:top-2.5 sm:left-2.5" />
            <span className="brass-pin absolute top-2 right-2 sm:top-2.5 sm:right-2.5" />
            <span className="brass-pin absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5" />
            <span className="brass-pin absolute bottom-2 right-2 sm:bottom-2.5 sm:right-2.5" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9e7747]/60 pb-2 px-1">
              <span className="font-fantasy text-xs font-black uppercase tracking-widest text-[#5c1d18] flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5 text-[#8c201b]" />
                Escolha o Tipo de Carta
              </span>
              <span className="text-xs font-bold text-[#6e4b25]">
                {dims.width} × {dims.height}px
              </span>
            </div>

            <div className="grid grid-cols-2 min-[380px]:grid-cols-3 sm:grid-cols-4 gap-2">
              {CARD_TYPE_TABS.map((tab) => {
                const active = state.type === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setState((s) => ({ ...s, type: tab.id }))}
                    className={`px-2.5 py-2.5 sm:py-2 rounded-md border-2 text-left transition-all cursor-pointer touch-manipulation ${
                      active
                        ? 'bg-[#8b1e1a] border-[#d69f42] text-[#fdf1d4] shadow-md -translate-y-[1px]'
                        : 'bg-[#f7ecd6] border-[#a88354] text-[#2e1a0c] hover:bg-[#efe0be] hover:border-[#785227]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-fantasy text-xs font-bold leading-tight">
                      <span className={active ? 'text-[#f2c86e]' : 'text-[#85461b]'}>
                        {tab.icon}
                      </span>
                      <span className="truncate">{tab.short}</span>
                    </div>
                    <div
                      className={`text-[11px] italic leading-tight mt-0.5 truncate ${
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
          <div className="guild-parchment relative rounded-lg p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <span className="brass-pin absolute top-2 left-2" />
            <span className="brass-pin absolute top-2 right-2" />
            <button
              type="button"
              onClick={handleExportJson}
              className="btn-tavern-leather inline-flex items-center justify-center gap-1.5 py-2.5 sm:py-2 px-3 rounded-md font-fantasy text-xs font-bold tracking-wide transition-all cursor-pointer touch-manipulation"
            >
              <FileDown className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#e8b85c]" />
              Salvar Projeto (JSON)
            </button>
            <label className="btn-tavern-leather inline-flex items-center justify-center gap-1.5 py-2.5 sm:py-2 px-3 rounded-md font-fantasy text-xs font-bold tracking-wide transition-all cursor-pointer touch-manipulation">
              <FileUp className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#a4d68c]" />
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
        <section
          ref={previewSectionRef}
          className={`lg:col-span-7 xl:col-span-7 order-1 lg:order-2 flex flex-col items-center gap-3 sm:gap-4 ${
            mobilePinned ? 'sticky top-[60px] z-30 lg:top-[82px]' : 'lg:sticky lg:top-[82px]'
          }`}
        >
          <div
            ref={previewContainerRef}
            className={`guild-display-frame relative w-full rounded-xl flex flex-col items-center justify-center ${
              mobilePinned
                ? 'p-2.5 sm:p-4 lg:p-7 min-h-0 lg:min-h-[400px]'
                : 'p-3 sm:p-5 lg:p-7 min-h-0 lg:min-h-[400px]'
            }`}
          >
            <BrassCorner pos="tl" />
            <BrassCorner pos="tr" />
            <BrassCorner pos="bl" />
            <BrassCorner pos="br" />

            <div className="w-full flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mb-2.5 sm:mb-4 px-1.5 sm:px-2 border-b border-[#8a622e]/40 pb-2">
              <span className="font-fantasy text-[11px] sm:text-xs font-bold tracking-wider text-[#e8c682] flex items-center gap-1.5 sm:gap-2 min-w-0">
                <ScrollText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d69c3e] shrink-0" />
                <span className="truncate">
                  <span className="hidden sm:inline">Mesa de Criação — </span>
                  <span className="text-[#fdf0cf]">{dims.label}</span>
                </span>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] sm:text-xs italic text-[#b89b6e]">
                  {Math.round(previewScale * 100)}%
                  <span className="hidden sm:inline">
                    {' '}
                    • Forja {dims.width * 2}×{dims.height * 2}px
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobilePinned((p) => !p)}
                  className={`lg:hidden inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-fantasy font-bold transition-colors cursor-pointer touch-manipulation ${
                    mobilePinned
                      ? 'bg-[#8b1e1a] border-[#d69f42] text-[#fdf1d4]'
                      : 'bg-[#2e1b0e] border-[#8c6332] text-[#e8c682]'
                  }`}
                  title={mobilePinned ? 'Desafixar prévia' : 'Fixar prévia no topo'}
                >
                  {mobilePinned ? (
                    <>
                      <PinOff className="w-3 h-3" />
                      Soltar
                    </>
                  ) : (
                    <>
                      <Pin className="w-3 h-3" />
                      Fixar
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Scaled Preview Stage */}
            <div
              className="relative flex items-center justify-center overflow-hidden rounded-[8px] drop-shadow-[0_14px_28px_rgba(0,0,0,0.8)]"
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

          {/* Forged Crimson & Gold Export Action Bar (hidden while compact-pinned on mobile) */}
          <div
            className={`w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 ${
              mobilePinned ? 'hidden lg:grid' : 'grid'
            }`}
          >
            <button
              type="button"
              onClick={() => handleExportImage('png')}
              disabled={exporting !== null}
              className="btn-wax-crimson py-3 sm:py-3.5 px-4 sm:px-5 rounded-lg font-fantasy font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
            >
              {exporting === 'png' ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : (
                <Download className="w-4 h-4 text-[#f2c86e] shrink-0" />
              )}
              <span>Salvar Carta como PNG (Alta Resolução)</span>
            </button>
            <button
              type="button"
              onClick={() => handleExportImage('jpg')}
              disabled={exporting !== null}
              className="btn-tavern-leather py-3 sm:py-3.5 px-4 sm:px-5 rounded-lg font-fantasy font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
            >
              {exporting === 'jpg' ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : (
                <Download className="w-4 h-4 text-[#e8b85c] shrink-0" />
              )}
              <span>Salvar Carta como JPG</span>
            </button>
          </div>
        </section>
      </main>
      )}

      {/* Mobile Floating Quick-Jump to Card Preview when scrolled into forms */}
      {activeSection === 'forge' && !mobilePinned && previewOutOfView && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="lg:hidden fixed bottom-4 right-4 z-40 btn-wax-crimson inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full font-fantasy text-xs font-bold tracking-wide shadow-2xl cursor-pointer touch-manipulation"
          aria-label="Voltar para visualização da carta"
        >
          <Eye className="w-4 h-4 text-[#f2c86e]" />
          Ver Carta
        </button>
      )}

      {/* Wax-Seal Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-5 sm:max-w-md z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#2b170b] border-2 border-[#d49e48] text-[#fae8c0] font-fantasy text-xs font-bold tracking-wide shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#e8b85c] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Official Icon Reference Grimoire Modal */}
      <IconReferenceModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
