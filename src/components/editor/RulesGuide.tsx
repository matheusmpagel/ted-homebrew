import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Compass,
  ListChecks,
  Shield,
  Footprints,
  Dices,
  Swords,
  Zap,
  HeartPulse,
  Flame,
  Backpack,
  Crown,
  FlaskConical,
  Search,
  X,
  AlertTriangle,
  Sparkles,
  ScrollText,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Layers,
} from 'lucide-react';
import { ICON_MAP } from '../../data/icons';
import {
  QUICK_REFERENCE_CARDS,
  RULES_CHAPTERS,
  RuleBlock,
  RuleChapter,
  RuleChapterIcon,
} from '../../data/rulesGuide';

interface Props {
  onOpenIconGrimoire: () => void;
}

const CHAPTER_ICONS: Record<RuleChapterIcon, React.ReactNode> = {
  compass: <Compass className="w-4 h-4" />,
  'list-checks': <ListChecks className="w-4 h-4" />,
  shield: <Shield className="w-4 h-4" />,
  footprints: <Footprints className="w-4 h-4" />,
  dices: <Dices className="w-4 h-4" />,
  swords: <Swords className="w-4 h-4" />,
  zap: <Zap className="w-4 h-4" />,
  'heart-pulse': <HeartPulse className="w-4 h-4" />,
  flame: <Flame className="w-4 h-4" />,
  backpack: <Backpack className="w-4 h-4" />,
  crown: <Crown className="w-4 h-4" />,
  flask: <FlaskConical className="w-4 h-4" />,
};

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\{\{icon:[a-z0-9_]+\}\}/g, ' ')
    .replace(/[*`]/g, '');
}

/** Renders rich inline text with **bold**, *italic*, `code`, and official {{icon:id}} glyphs. */
const RichRuleText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\{\{icon:[a-z0-9_]+\}\}|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('{{icon:') && part.endsWith('}}')) {
          const iconId = part.slice(7, -2);
          const def = ICON_MAP[iconId];
          if (!def) return null;
          return (
            <img
              key={idx}
              src={def.src}
              alt={def.label}
              title={`${def.label} — ${def.description}`}
              loading="lazy"
              className="inline-block h-[22px] w-auto max-w-[68px] object-contain align-[-5px] mx-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]"
            />
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-bold text-[#231208]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <em key={idx} className="italic text-[#4e3117]">
              {part.slice(1, -1)}
            </em>
          );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 rounded bg-[#dfd0af] border border-[#b69260] text-[13px] font-bold text-[#5c1d18]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};

const RuleBlockRenderer: React.FC<{ block: RuleBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-[15px] sm:text-base text-[#36200f] leading-relaxed">
          <RichRuleText text={block.text} />
        </p>
      );

    case 'bullets':
      return (
        <ul className="space-y-2.5 pl-0.5">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-[15px] sm:text-base text-[#36200f] leading-relaxed"
            >
              <span className="mt-2 w-2 h-2 rounded-full bg-[#8b1e1a] ring-2 ring-[#d4a359]/70 shrink-0" />
              <span className="min-w-0 flex-1">
                <RichRuleText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );

    case 'steps':
      return (
        <ol className="space-y-2.5">
          {block.items.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg bg-[#f6ebd3]/80 border border-[#bfa070] shadow-[inset_0_1px_0_rgba(255,250,238,0.7)]"
            >
              <span className="w-7 h-7 rounded-md bg-[#3c2312] text-[#f2cb79] border border-[#966a2e] font-fantasy text-xs font-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 text-[15px] sm:text-base text-[#36200f] leading-relaxed">
                {step.title && (
                  <div className="font-fantasy text-xs sm:text-sm font-bold text-[#6e1c16] tracking-wide mb-0.5">
                    {step.title}
                  </div>
                )}
                <RichRuleText text={step.text} />
              </div>
            </li>
          ))}
        </ol>
      );

    case 'callout': {
      const styles =
        block.tone === 'warning'
          ? {
              box: 'bg-[#f4dfda] border-[#a83832] text-[#451310]',
              title: 'text-[#7c1915]',
              iconBg: 'bg-[#8b1e1a] text-[#fbe8bc]',
              icon: <AlertTriangle className="w-4 h-4" />,
            }
          : block.tone === 'tip'
            ? {
                box: 'bg-[#e3edd8] border-[#6a8f4e] text-[#223516]',
                title: 'text-[#2e521b]',
                iconBg: 'bg-[#3f6b27] text-[#eef8e0]',
                icon: <Sparkles className="w-4 h-4" />,
              }
            : {
                box: 'bg-[#f3e5c5] border-[#a87c3c] text-[#3a2210]',
                title: 'text-[#6c3f14]',
                iconBg: 'bg-[#6b4218] text-[#f7dca1]',
                icon: <ScrollText className="w-4 h-4" />,
              };
      return (
        <div className={`rounded-lg border-l-4 border p-3.5 flex items-start gap-3 ${styles.box}`}>
          <span
            className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 shadow-sm ${styles.iconBg}`}
          >
            {styles.icon}
          </span>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className={`font-fantasy text-xs sm:text-sm font-black tracking-wide ${styles.title}`}>
              {block.title}
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed">
              <RichRuleText text={block.text} />
            </p>
          </div>
        </div>
      );
    }

    case 'table':
      return (
        <div className="overflow-x-auto rounded-lg border border-[#a88250] bg-[#f8efe0] shadow-sm">
          <table className="w-full text-left border-collapse min-w-[440px]">
            <thead>
              <tr className="bg-[#3a2212] text-[#f4d799]">
                {block.headers.map((h, i) => (
                  <th
                    key={i}
                    className="px-3.5 py-2.5 font-fantasy text-xs font-bold tracking-wide border-b border-[#805a2c]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={
                    rIdx % 2 === 0
                      ? 'bg-[#faf2e3]'
                      : 'bg-[#efe1c2]/75'
                  }
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3.5 py-2.5 text-sm text-[#321d0e] leading-snug border-t border-[#ccb084]/70 align-middle"
                    >
                      <RichRuleText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
};

function chapterMatchesQuery(chapter: RuleChapter, normQuery: string): boolean {
  if (!normQuery) return true;
  if (normalizeText(`${chapter.title} ${chapter.shortTitle} ${chapter.subtitle}`).includes(normQuery)) {
    return true;
  }
  return chapter.subsections.some((sub) => {
    if (normalizeText(sub.title).includes(normQuery)) return true;
    return sub.blocks.some((b) => {
      if (b.type === 'paragraph') return normalizeText(b.text).includes(normQuery);
      if (b.type === 'bullets') return b.items.some((i) => normalizeText(i).includes(normQuery));
      if (b.type === 'steps') {
        return b.items.some((s) =>
          normalizeText(`${s.title ?? ''} ${s.text}`).includes(normQuery)
        );
      }
      if (b.type === 'callout') {
        return normalizeText(`${b.title} ${b.text}`).includes(normQuery);
      }
      if (b.type === 'table') {
        return (
          b.headers.some((h) => normalizeText(h).includes(normQuery)) ||
          b.rows.some((r) => r.some((c) => normalizeText(c).includes(normQuery)))
        );
      }
      return false;
    });
  });
}

export const RulesGuide: React.FC<Props> = ({ onOpenIconGrimoire }) => {
  const [selectedId, setSelectedId] = useState<string>(RULES_CHAPTERS[0].id);
  const [viewAll, setViewAll] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [showQuickRef, setShowQuickRef] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const normQuery = normalizeText(query.trim());

  const filteredChapters = useMemo(() => {
    if (!normQuery) return RULES_CHAPTERS;
    return RULES_CHAPTERS.filter((ch) => chapterMatchesQuery(ch, normQuery));
  }, [normQuery]);

  const displayedChapters = useMemo(() => {
    if (normQuery || viewAll) return filteredChapters;
    const found = RULES_CHAPTERS.find((c) => c.id === selectedId);
    return found ? [found] : [RULES_CHAPTERS[0]];
  }, [normQuery, viewAll, filteredChapters, selectedId]);

  const currentIndex = RULES_CHAPTERS.findIndex((c) => c.id === selectedId);
  const prevChapter = currentIndex > 0 ? RULES_CHAPTERS[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < RULES_CHAPTERS.length - 1
      ? RULES_CHAPTERS[currentIndex + 1]
      : null;

  const selectChapter = (id: string) => {
    setSelectedId(id);
    setViewAll(false);
    setQuery('');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-4 sm:space-y-5 pb-14">
      {/* Intro Parchment Banner + Search Bar */}
      <div className="guild-parchment relative rounded-xl px-4 sm:px-6 py-4 sm:py-5 space-y-4">
        <span className="brass-pin absolute top-2.5 left-2.5" />
        <span className="brass-pin absolute top-2.5 right-2.5" />
        <span className="brass-pin absolute bottom-2.5 left-2.5" />
        <span className="brass-pin absolute bottom-2.5 right-2.5" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-fantasy text-base sm:text-lg font-black tracking-wide text-[#5c1d18] flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-[#8c201b] shrink-0" />
              Manual dos Aventureiros — Guia Completo de Regras (PT-BR)
            </h2>
            <p className="text-sm text-[#3d2311] leading-snug">
              Todas as regras oficiais do jogo base, Modo Solo e da mini-expansão{' '}
              <strong>Poções &amp; Perigos</strong> organizadas por tópico e ilustradas com os
              ícones do jogo para consulta rápida durante a partida.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowQuickRef((v) => !v)}
              className={`min-h-[40px] px-3.5 py-2 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center gap-1.5 transition-all cursor-pointer touch-manipulation ${
                showQuickRef ? 'btn-wax-crimson' : 'btn-forged-gold'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Resumo de Mesa</span>
              {showQuickRef ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenIconGrimoire}
              className="btn-tavern-leather min-h-[40px] px-3.5 py-2 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center gap-1.5 transition-all cursor-pointer touch-manipulation"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#e6b355]" />
              <span>Grimório de Ícones</span>
            </button>
          </div>
        </div>

        {/* Instant Search Input */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7c562a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar regra ou dúvida... ex: armadilha, contra-ataque, altar, tocha, poção, inconsciente"
              aria-label="Buscar no Guia de Regras"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-lg bg-[#fbf4e6] border-2 border-[#a88250] text-[16px] sm:text-sm font-semibold text-[#26150a] placeholder:text-[#8c6e4b] shadow-[inset_0_1px_3px_rgba(64,38,14,0.16)] focus:outline-none focus:border-[#8b1e1a] focus:ring-2 focus:ring-[#8b1e1a]/25 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#6c4b27] hover:bg-[#e5d2ab] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setViewAll((v) => !v);
              setQuery('');
            }}
            className={`min-h-[44px] px-4 py-2 rounded-lg font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer touch-manipulation shrink-0 ${
              viewAll && !normQuery
                ? 'bg-[#8b1e1a] border-[#d69f42] text-[#fdf1d4] shadow-sm'
                : 'bg-[#efe0be] hover:bg-[#e5d0a3] border-[#9e794c] text-[#3a2210]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{viewAll && !normQuery ? 'Mostrando Todos (12)' : 'Ver Todos os Tópicos'}</span>
          </button>
        </div>

        {normQuery && (
          <div className="text-xs font-bold text-[#5c3a1b]">
            {filteredChapters.length === 0
              ? `Nenhum tópico encontrado para "${query.trim()}". Tente outro termo (ex: dado, goblin, feitiço, portal).`
              : `${filteredChapters.length} ${
                  filteredChapters.length === 1 ? 'tópico encontrado' : 'tópicos encontrados'
                } para "${query.trim()}".`}
          </div>
        )}
      </div>

      {/* Collapsible Quick Table Reference (Cheat Sheet) */}
      {showQuickRef && (
        <section
          aria-label="Resumo Rápido de Mesa"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
        >
          {QUICK_REFERENCE_CARDS.map((card) => (
            <div
              key={card.title}
              className="guild-parchment relative rounded-xl p-4 space-y-2.5 border-2 border-[#a87c3c]"
            >
              <span className="brass-pin absolute top-2 left-2" />
              <span className="brass-pin absolute top-2 right-2" />
              <div className="flex items-center gap-2 pt-0.5">
                <span className="w-7 h-7 rounded-md bg-[#8b1e1a] text-[#f5d07a] border border-[#d69f42] flex items-center justify-center shrink-0 shadow-sm">
                  {CHAPTER_ICONS[card.icon]}
                </span>
                <h3 className="font-fantasy text-xs sm:text-sm font-black text-[#4d1712] tracking-wide">
                  {card.title}
                </h3>
              </div>
              <ul className="space-y-1.5">
                {card.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#331e0e] leading-snug"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8b1e1a] shrink-0" />
                    <span className="min-w-0 flex-1">
                      <RichRuleText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Mobile Compact Topic Switcher */}
      <div className="lg:hidden guild-parchment relative rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left cursor-pointer touch-manipulation"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-md bg-[#3c2312] text-[#e8be6a] border border-[#8a6029] flex items-center justify-center shrink-0">
              {CHAPTER_ICONS[
                (RULES_CHAPTERS.find((c) => c.id === selectedId) ?? RULES_CHAPTERS[0]).icon
              ]}
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e1c16]">
                Tópico Selecionado ({RULES_CHAPTERS.length} capítulos)
              </div>
              <div className="font-fantasy text-sm font-black text-[#2b170a] truncate">
                {viewAll
                  ? 'Todos os Tópicos (01–12)'
                  : `${(RULES_CHAPTERS.find((c) => c.id === selectedId) ?? RULES_CHAPTERS[0]).number}. ${
                      (RULES_CHAPTERS.find((c) => c.id === selectedId) ?? RULES_CHAPTERS[0]).shortTitle
                    }`}
              </div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-[#3c2312] text-[#f2cb79] font-fantasy text-[11px] font-bold inline-flex items-center gap-1 shrink-0">
            Índice
            {mobileMenuOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </span>
        </button>

        {mobileMenuOpen && (
          <div className="p-3 pt-2 border-t border-[#a88250]/70 grid grid-cols-2 gap-1.5 bg-[#f4e7cb]/70">
            {RULES_CHAPTERS.map((ch) => {
              const active = !viewAll && !normQuery && selectedId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => selectChapter(ch.id)}
                  className={`flex items-center gap-2 px-2.5 py-2.5 rounded-md text-left font-fantasy text-xs font-bold border transition-colors cursor-pointer touch-manipulation ${
                    active
                      ? 'bg-[#8b1e1a] text-[#fdf1d4] border-[#d69f42] shadow-sm'
                      : 'bg-[#fbf3e1] text-[#321d0e] border-[#b69362] hover:bg-[#eddcb8]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-black shrink-0 ${
                      active ? 'text-[#f4cd74]' : 'text-[#8b1e1a]'
                    }`}
                  >
                    {ch.number}
                  </span>
                  <span className="truncate">{ch.shortTitle}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Split: Desktop Sidebar Index + Chapter Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Desktop Sticky Chapter Index */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-4">
          <div className="guild-parchment relative rounded-xl overflow-hidden border-2 border-[#7d5827]">
            <div className="guild-beam px-4 py-3 flex items-center justify-between">
              <span className="font-fantasy text-xs font-bold tracking-wider uppercase text-[#f6dfaa] flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-[#e8b85c]" />
                Índice de Tópicos
              </span>
              <span className="text-[11px] font-bold text-[#cbb186]">12 capítulos</span>
            </div>

            <nav aria-label="Tópicos do Guia de Regras" className="p-2.5 space-y-1">
              {RULES_CHAPTERS.map((ch) => {
                const active = !viewAll && !normQuery && selectedId === ch.id;
                const badgeCls =
                  ch.accent === 'purple'
                    ? active
                      ? 'bg-[#5c2c84] text-[#f3e4ff] border-[#cfa8f5]'
                      : 'bg-[#4b236b] text-[#e7cffc] border-[#8b5db0]'
                    : ch.accent === 'crimson'
                      ? active
                        ? 'bg-[#5e1210] text-[#f5cf7a] border-[#e6b355]'
                        : 'bg-[#7d1b17] text-[#fbe3b0] border-[#b45c36]'
                      : active
                        ? 'bg-[#5e1210] text-[#f5cf7a] border-[#e6b355]'
                        : 'bg-[#3c2312] text-[#e8be6a] border-[#8a6029]';

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(ch.id)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#8b1e1a] text-[#fdf1d4] border border-[#d69f42] shadow-md'
                        : 'text-[#2e1a0c] hover:bg-[#dfcba2] border border-transparent'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 ${badgeCls}`}
                    >
                      {CHAPTER_ICONS[ch.icon]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-fantasy text-xs font-bold leading-tight truncate">
                        <span
                          className={`mr-1.5 ${
                            active ? 'text-[#f4cd74]' : 'text-[#8b1e1a]'
                          }`}
                        >
                          {ch.number}.
                        </span>
                        {ch.shortTitle}
                      </div>
                      <div
                        className={`text-[11px] italic truncate ${
                          active ? 'text-[#f2ddb2]/90' : 'text-[#6c4b27]'
                        }`}
                      >
                        {ch.subsections.length}{' '}
                        {ch.subsections.length === 1 ? 'seção' : 'seções'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Chapter Content Column */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          {displayedChapters.length === 0 ? (
            <div className="guild-parchment relative rounded-xl p-8 text-center space-y-3">
              <Search className="w-8 h-8 text-[#8c201b] mx-auto opacity-75" />
              <h3 className="font-fantasy text-base font-bold text-[#3d2311]">
                Nenhuma regra encontrada
              </h3>
              <p className="text-sm text-[#5c3c1e]">
                Não encontramos trechos correspondentes a <strong>"{query.trim()}"</strong>.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn-wax-crimson px-4 py-2 rounded-md font-fantasy text-xs font-bold cursor-pointer"
              >
                Limpar Busca
              </button>
            </div>
          ) : (
            displayedChapters.map((chapter) => {
              const headerAccent =
                chapter.accent === 'purple'
                  ? 'from-[#3a1a54] via-[#2b1240] to-[#1e0c2e] border-[#9661c4]'
                  : chapter.accent === 'crimson'
                    ? 'from-[#541512] via-[#3c110e] to-[#270a08] border-[#c27e35]'
                    : 'from-[#331f11] via-[#24150b] to-[#190e07] border-[#7d5827]';

              return (
                <article
                  key={chapter.id}
                  className="guild-parchment relative rounded-xl overflow-hidden border-2 border-[#7d5827]"
                >
                  {/* Chapter Oak/Banner Header */}
                  <header
                    className={`bg-gradient-to-b ${headerAccent} border-b-[3px] px-4 sm:px-6 py-4 flex items-start sm:items-center gap-3.5`}
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#1d1007]/80 border-2 border-[#d69f42] text-[#f5cf7a] flex items-center justify-center shrink-0 shadow-md">
                      {CHAPTER_ICONS[chapter.icon]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-fantasy text-[11px] font-bold tracking-widest uppercase text-[#e6be72]">
                        Capítulo {chapter.number}
                        {chapter.accent === 'purple' && ' • Mini-Expansão'}
                      </div>
                      <h3 className="font-fantasy text-base sm:text-xl font-black text-[#fbf0d4] leading-tight">
                        {chapter.title}
                      </h3>
                      <p className="text-xs sm:text-sm italic text-[#d8c095] mt-0.5 leading-snug">
                        {chapter.subtitle}
                      </p>
                    </div>
                  </header>

                  {/* Subsections */}
                  <div className="p-4 sm:p-6 space-y-6">
                    {chapter.subsections.map((sub, subIdx) => (
                      <section
                        key={sub.id}
                        className={
                          subIdx > 0 ? 'pt-5 border-t border-[#b69260]/70 space-y-3' : 'space-y-3'
                        }
                      >
                        <h4 className="font-fantasy text-sm sm:text-base font-black text-[#5c1d18] tracking-wide flex items-center gap-2">
                          <span className="w-1.5 h-5 rounded-full bg-[#8b1e1a] shrink-0" />
                          <span>{sub.title}</span>
                        </h4>
                        <div className="space-y-3">
                          {sub.blocks.map((block, bIdx) => (
                            <RuleBlockRenderer key={bIdx} block={block} />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                </article>
              );
            })
          )}

          {/* Previous / Next Chapter Footer Navigation (single-chapter mode) */}
          {!normQuery && !viewAll && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => selectChapter(prevChapter.id)}
                  className="btn-tavern-leather p-3 sm:px-4 sm:py-3 rounded-lg flex items-center gap-2.5 text-left cursor-pointer touch-manipulation"
                >
                  <ChevronLeft className="w-4 h-4 text-[#e8b85c] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-[#cbb186]">
                      Anterior
                    </div>
                    <div className="font-fantasy text-xs sm:text-sm font-bold text-[#f9e7c2] truncate">
                      {prevChapter.number}. {prevChapter.shortTitle}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => selectChapter(nextChapter.id)}
                  className="btn-wax-crimson p-3 sm:px-4 sm:py-3 rounded-lg flex items-center justify-end gap-2.5 text-right cursor-pointer touch-manipulation"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-[#f3cfa0]/90">
                      Próximo
                    </div>
                    <div className="font-fantasy text-xs sm:text-sm font-bold text-[#fdf1d4] truncate">
                      {nextChapter.number}. {nextChapter.shortTitle}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#f2c86e] shrink-0" />
                </button>
              ) : (
                <div />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
