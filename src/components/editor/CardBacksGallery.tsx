import React, { useEffect, useState } from 'react';
import {
  Download,
  Crown,
  Skull,
  Swords,
  ScrollText,
  Sparkles,
  FlaskConical,
  DoorOpen,
  Shield,
  ZoomIn,
  X,
  Loader2,
  Printer,
  Languages,
} from 'lucide-react';

interface CardBackItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  file: string;
  downloadSlug: string;
  dimensions: string;
  printSize: string;
  landscape?: boolean;
  icon: React.ReactNode;
}

const BASE = import.meta.env.BASE_URL;
const backSrc = (file: string) => `${BASE}backs/${file}`;

const SQUARE_BACKS: CardBackItem[] = [
  {
    id: 'loot',
    title: 'Saque (Loot)',
    tag: 'Baralho de Saque',
    description: 'Verso dourado com bolsa de equipamentos para itens comuns e conjuntos lendários.',
    file: 'back-loot.png',
    downloadSlug: 'ted-verso-saque',
    dimensions: '800 × 800px',
    printSize: '63 × 63 mm',
    icon: <ScrollText className="w-4 h-4" />,
  },
  {
    id: 'spell',
    title: 'Magia (Spell)',
    tag: 'Baralho de Magia',
    description: 'Verso azul arcano com estrela de 4 pontas para todas as cartas de magia.',
    file: 'back-spell.png',
    downloadSlug: 'ted-verso-magia',
    dimensions: '800 × 800px',
    printSize: '63 × 63 mm',
    icon: <Sparkles className="w-4 h-4" />,
  },
  {
    id: 'potion',
    title: 'Poção (Potion)',
    tag: 'Potions & Perils',
    description: 'Verso púrpura da mini-expansão Potions & Perils com o pentágono do frasco.',
    file: 'back-potion.png',
    downloadSlug: 'ted-verso-pocao',
    dimensions: '800 × 800px',
    printSize: '63 × 63 mm',
    icon: <FlaskConical className="w-4 h-4" />,
  },
  {
    id: 'goblin',
    title: 'Goblin',
    tag: 'Baralho de Goblins',
    description: 'Verso de madeira escura com gemas verdes e o emblema dos Goblins.',
    file: 'back-goblin.png',
    downloadSlug: 'ted-verso-goblin',
    dimensions: '800 × 800px',
    printSize: '63 × 63 mm',
    icon: <Swords className="w-4 h-4" />,
  },
  {
    id: 'minion',
    title: 'Minion (Lacaio)',
    tag: 'Baralho de Lacaios',
    description: 'Verso rubro com moldura âmbar flamejante e crânio de Lacaio.',
    file: 'back-minion.png',
    downloadSlug: 'ted-verso-minion',
    dimensions: '800 × 800px',
    printSize: '63 × 63 mm',
    icon: <Skull className="w-4 h-4" />,
  },
  {
    id: 'room',
    title: 'Sala de Masmorra',
    tag: 'Deck de Masmorra',
    description: 'Verso em pedra esculpida com arco central para todas as salas da masmorra.',
    file: 'back-room.png',
    downloadSlug: 'ted-verso-sala',
    dimensions: '800 × 800px',
    printSize: '63 × 63 mm',
    icon: <DoorOpen className="w-4 h-4" />,
  },
];

const HERO_BACKS: Record<'pt' | 'en', CardBackItem> = {
  pt: {
    id: 'hero-pt',
    title: 'Herói (Hero Mat — Guia de Ícones)',
    tag: 'Verso Oficial • Português (PT-BR)',
    description:
      'Verso genérico oficial de todos os Tabuleiros de Herói do jogo base: mini guia de ícones em pergaminho com Recursos, Perícias, Testes, Ações, Masmorra, Modificadores e Alvos.',
    file: 'back-hero-pt.png',
    downloadSlug: 'ted-verso-heroi-pt',
    dimensions: '1400 × 1000px',
    printSize: '105 × 75 mm',
    landscape: true,
    icon: <Shield className="w-4 h-4" />,
  },
  en: {
    id: 'hero-en',
    title: 'Herói (Hero Mat — Icon Guide)',
    tag: 'Verso Oficial • English (EN)',
    description:
      'Versão original em inglês do verso dos Tabuleiros de Herói (Resources, Skills, Skill Check, Hero Actions, Dungeon, Modifiers e Targeting) fiel ao jogo base.',
    file: 'back-hero-en.png',
    downloadSlug: 'ted-verso-heroi-en',
    dimensions: '1400 × 1000px',
    printSize: '105 × 75 mm',
    landscape: true,
    icon: <Shield className="w-4 h-4" />,
  },
};

const BOSS_BACK: CardBackItem = {
  id: 'boss',
  title: 'Chefe (Boss Mat — Ato 1)',
  tag: 'Porta do Covil',
  description:
    'Verso oficial do Tabuleiro de Chefe: porta lacrada do Ato 1 com trilha de altares para 1–2, 3 e 4 heróis.',
  file: 'back-boss.png',
  downloadSlug: 'ted-verso-chefe',
  dimensions: '1000 × 715px',
  printSize: '105 × 75 mm',
  landscape: true,
  icon: <Crown className="w-4 h-4" />,
};

interface Props {
  onToast: (msg: string) => void;
}

export const CardBacksGallery: React.FC<Props> = ({ onToast }) => {
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<CardBackItem | null>(null);
  const [heroLang, setHeroLang] = useState<'pt' | 'en'>('pt');

  const activeHeroBack = HERO_BACKS[heroLang];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const downloadBack = async (item: CardBackItem, format: 'png' | 'jpg') => {
    const key = `${item.id}-${format}`;
    if (downloadingKey) return;
    setDownloadingKey(key);
    try {
      const url = backSrc(item.file);
      if (format === 'png') {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Falha ao carregar imagem');
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = `${item.downloadSlug}.png`;
        a.click();
        URL.revokeObjectURL(blobUrl);
      } else {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Falha ao converter JPG'));
          img.src = url;
        });
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas indisponível');
        ctx.fillStyle = '#140c07';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `${item.downloadSlug}.jpg`;
        a.click();
      }
      onToast(`Verso "${item.title}" baixado em ${format.toUpperCase()}!`);
    } catch (err) {
      console.error('Back download failed:', err);
      onToast('Não foi possível baixar o verso. Tente novamente.');
    } finally {
      setDownloadingKey(null);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-14">
      {/* Intro Parchment Banner */}
      <div className="guild-parchment relative rounded-xl px-4 sm:px-6 py-4 sm:py-5">
        <span className="brass-pin absolute top-2.5 left-2.5" />
        <span className="brass-pin absolute top-2.5 right-2.5" />
        <span className="brass-pin absolute bottom-2.5 left-2.5" />
        <span className="brass-pin absolute bottom-2.5 right-2.5" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-fantasy text-base sm:text-lg font-black tracking-wide text-[#5c1d18] flex items-center gap-2">
              <Printer className="w-5 h-5 text-[#8c201b] shrink-0" />
              Versos Oficiais das Cartas (Impressão Frente e Verso)
            </h2>
            <p className="text-sm text-[#3d2311] leading-snug">
              Baixe a parte traseira oficial de cada baralho em alta resolução e sem marcas de corte,
              pronta para imprimir no verso das suas cartas homebrew.
            </p>
          </div>
          <div className="shrink-0 px-3 py-2 rounded-md bg-[#efe0be] border border-[#a98456] text-xs text-[#3d2311] space-y-0.5">
            <div className="font-fantasy font-bold text-[#6e1c16]">Tamanhos de Impressão</div>
            <div>• Cartas Quadradas: <strong>63 × 63 mm</strong></div>
            <div>• Tabuleiro de Chefe / Herói: <strong>105 × 75 mm</strong></div>
          </div>
        </div>
      </div>

      {/* 6 Square Deck Backs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {SQUARE_BACKS.map((item) => (
          <article
            key={item.id}
            className="guild-parchment relative rounded-xl p-4 flex flex-col gap-3"
          >
            <span className="brass-pin absolute top-2 left-2" />
            <span className="brass-pin absolute top-2 right-2" />

            {/* Card Header */}
            <div className="flex items-center justify-between gap-2 pt-0.5 px-1">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-md bg-[#3c2312] text-[#e8be6a] border border-[#8a6029] flex items-center justify-center shrink-0">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <h3 className="font-fantasy text-sm font-black text-[#2b170a] truncate">
                    {item.title}
                  </h3>
                  <div className="text-[11px] italic text-[#6c4b27] truncate">{item.tag}</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#5c3a1b] bg-[#f7edd6] border border-[#b59264] rounded px-2 py-0.5 shrink-0">
                {item.printSize}
              </span>
            </div>

            {/* Framed Preview Stage */}
            <button
              type="button"
              onClick={() => setLightbox(item)}
              className="group guild-display-frame relative rounded-lg p-3.5 flex items-center justify-center cursor-pointer overflow-hidden touch-manipulation"
              aria-label={`Ampliar verso ${item.title}`}
            >
              <img
                src={backSrc(item.file)}
                alt={`Verso oficial da carta ${item.title}`}
                loading="lazy"
                className="w-full max-w-[230px] aspect-square object-contain rounded-[10px] shadow-[0_10px_24px_rgba(0,0,0,0.8)] transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-md bg-[#24140a]/90 border border-[#a87b3c] text-[#f2cb79] opacity-85 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>

            <p className="text-xs text-[#4a2e17] leading-relaxed flex-1 px-0.5">
              {item.description}
            </p>

            {/* Download Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => downloadBack(item, 'png')}
                disabled={downloadingKey !== null}
                className="btn-wax-crimson py-2.5 px-3 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
              >
                {downloadingKey === `${item.id}-png` ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#f2c86e]" />
                )}
                Baixar PNG
              </button>
              <button
                type="button"
                onClick={() => downloadBack(item, 'jpg')}
                disabled={downloadingKey !== null}
                className="btn-tavern-leather py-2.5 px-3 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
              >
                {downloadingKey === `${item.id}-jpg` ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#e8b85c]" />
                )}
                Baixar JPG
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Row: Hero Mat Back (Icon Guide) + Boss Mat Back (Act 1) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* Hero Mat Back Card (with PT-BR / EN toggle) */}
        <article className="guild-parchment relative rounded-xl p-4 sm:p-5 flex flex-col gap-3.5">
          <span className="brass-pin absolute top-2 left-2" />
          <span className="brass-pin absolute top-2 right-2" />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 px-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-md bg-[#3c2312] text-[#e8be6a] border border-[#8a6029] flex items-center justify-center shrink-0">
                {activeHeroBack.icon}
              </span>
              <div className="min-w-0">
                <h3 className="font-fantasy text-sm sm:text-base font-black text-[#2b170a] truncate">
                  {activeHeroBack.title}
                </h3>
                <div className="text-xs italic text-[#6c4b27] truncate">
                  {activeHeroBack.tag} • {activeHeroBack.dimensions}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Language Switcher: PT-BR / EN */}
              <div
                className="inline-flex items-center rounded-md bg-[#d8c196] border border-[#9e794c] p-0.5"
                role="group"
                aria-label="Idioma do verso do Tabuleiro de Herói"
              >
                <Languages className="w-3.5 h-3.5 text-[#5c3a1b] mx-1.5 shrink-0" />
                {(['pt', 'en'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setHeroLang(code)}
                    className={`px-2 py-1 rounded text-[11px] font-fantasy font-bold uppercase transition-colors cursor-pointer touch-manipulation ${
                      heroLang === code
                        ? 'bg-[#8b1e1a] text-[#fdf1d4] shadow-sm'
                        : 'text-[#3d2311] hover:bg-[#ead8b4]'
                    }`}
                  >
                    {code === 'pt' ? 'PT-BR' : 'EN'}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-bold text-[#5c3a1b] bg-[#f7edd6] border border-[#b59264] rounded px-2 py-0.5">
                {activeHeroBack.printSize}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightbox(activeHeroBack)}
            className="group guild-display-frame relative w-full rounded-lg p-3.5 flex items-center justify-center cursor-pointer overflow-hidden touch-manipulation"
            aria-label={`Ampliar verso ${activeHeroBack.title}`}
          >
            <img
              src={backSrc(activeHeroBack.file)}
              alt={`Verso oficial ${activeHeroBack.title}`}
              loading="lazy"
              className="w-full max-w-[460px] aspect-[1400/1000] object-contain rounded-[8px] shadow-[0_10px_24px_rgba(0,0,0,0.85)] transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-md bg-[#24140a]/90 border border-[#a87b3c] text-[#f2cb79] opacity-85 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </span>
          </button>

          <p className="text-xs sm:text-sm text-[#4a2e17] leading-relaxed flex-1 px-0.5">
            {activeHeroBack.description}
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => downloadBack(activeHeroBack, 'png')}
              disabled={downloadingKey !== null}
              className="btn-wax-crimson py-2.5 px-4 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
            >
              {downloadingKey === `${activeHeroBack.id}-png` ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[#f2c86e]" />
              )}
              Baixar PNG
            </button>
            <button
              type="button"
              onClick={() => downloadBack(activeHeroBack, 'jpg')}
              disabled={downloadingKey !== null}
              className="btn-tavern-leather py-2.5 px-4 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
            >
              {downloadingKey === `${activeHeroBack.id}-jpg` ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[#e8b85c]" />
              )}
              Baixar JPG
            </button>
          </div>
        </article>

        {/* Boss Mat Back Card */}
        <article className="guild-parchment relative rounded-xl p-4 sm:p-5 flex flex-col gap-3.5">
          <span className="brass-pin absolute top-2 left-2" />
          <span className="brass-pin absolute top-2 right-2" />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 px-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-md bg-[#3c2312] text-[#e8be6a] border border-[#8a6029] flex items-center justify-center shrink-0">
                {BOSS_BACK.icon}
              </span>
              <div className="min-w-0">
                <h3 className="font-fantasy text-sm sm:text-base font-black text-[#2b170a] truncate">
                  {BOSS_BACK.title}
                </h3>
                <div className="text-xs italic text-[#6c4b27] truncate">
                  {BOSS_BACK.tag} • {BOSS_BACK.dimensions}
                </div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#5c3a1b] bg-[#f7edd6] border border-[#b59264] rounded px-2 py-0.5 shrink-0">
              {BOSS_BACK.printSize}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setLightbox(BOSS_BACK)}
            className="group guild-display-frame relative w-full rounded-lg p-3.5 flex items-center justify-center cursor-pointer overflow-hidden touch-manipulation"
            aria-label={`Ampliar verso ${BOSS_BACK.title}`}
          >
            <img
              src={backSrc(BOSS_BACK.file)}
              alt={`Verso oficial ${BOSS_BACK.title}`}
              loading="lazy"
              className="w-full max-w-[460px] aspect-[1000/715] object-contain rounded-[8px] shadow-[0_10px_24px_rgba(0,0,0,0.85)] transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-md bg-[#24140a]/90 border border-[#a87b3c] text-[#f2cb79] opacity-85 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </span>
          </button>

          <p className="text-xs sm:text-sm text-[#4a2e17] leading-relaxed flex-1 px-0.5">
            {BOSS_BACK.description}
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => downloadBack(BOSS_BACK, 'png')}
              disabled={downloadingKey !== null}
              className="btn-wax-crimson py-2.5 px-4 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
            >
              {downloadingKey === `${BOSS_BACK.id}-png` ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[#f2c86e]" />
              )}
              Baixar PNG
            </button>
            <button
              type="button"
              onClick={() => downloadBack(BOSS_BACK, 'jpg')}
              disabled={downloadingKey !== null}
              className="btn-tavern-leather py-2.5 px-4 rounded-md font-fantasy text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 transition-all disabled:opacity-60 cursor-pointer touch-manipulation"
            >
              {downloadingKey === `${BOSS_BACK.id}-jpg` ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[#e8b85c]" />
              )}
              Baixar JPG
            </button>
          </div>
        </article>
      </div>

      {/* Full-Size Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Prévia do verso ${lightbox.title}`}
        >
          <div className="guild-parchment relative w-full max-w-2xl max-h-[92dvh] rounded-xl overflow-hidden flex flex-col border-[3px] border-[#6b4319]">
            <div className="guild-beam shrink-0 flex items-center justify-between gap-2 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <h3 className="font-fantasy text-sm sm:text-base font-bold text-[#f6dfaa] truncate">
                  Verso — {lightbox.title}
                </h3>
                <p className="text-xs italic text-[#cbb186]">
                  {lightbox.dimensions} • Impressão sugerida: {lightbox.printSize}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {lightbox.id.startsWith('hero-') && (
                  <div
                    className="inline-flex items-center rounded-md bg-[#2a170c] border border-[#805a2c] p-0.5"
                    role="group"
                    aria-label="Alternar idioma do verso do Herói"
                  >
                    {(['pt', 'en'] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setHeroLang(code);
                          setLightbox(HERO_BACKS[code]);
                        }}
                        className={`px-2 py-1 rounded text-[11px] font-fantasy font-bold uppercase transition-colors cursor-pointer touch-manipulation ${
                          heroLang === code
                            ? 'bg-[#8b1e1a] text-[#fdf1d4]'
                            : 'text-[#d8be92] hover:text-[#fdf1d4]'
                        }`}
                      >
                        {code === 'pt' ? 'PT-BR' : 'EN'}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Fechar prévia"
                  className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md bg-[#3c2312] hover:bg-[#523018] text-[#e6c78c] border border-[#805a2c] cursor-pointer touch-manipulation shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 p-4 sm:p-6 bg-[#170e08] flex items-center justify-center overflow-auto">
              <img
                src={backSrc(lightbox.file)}
                alt={`Verso ${lightbox.title}`}
                className="max-h-[60dvh] w-auto object-contain rounded-[12px] shadow-2xl"
              />
            </div>

            <div className="shrink-0 p-3.5 sm:p-4 bg-[#e2cba0] border-t border-[#a88250] grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => downloadBack(lightbox, 'png')}
                disabled={downloadingKey !== null}
                className="btn-wax-crimson py-2.5 px-4 rounded-md font-fantasy text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
              >
                <Download className="w-4 h-4 text-[#f2c86e]" />
                Baixar PNG
              </button>
              <button
                type="button"
                onClick={() => downloadBack(lightbox, 'jpg')}
                disabled={downloadingKey !== null}
                className="btn-tavern-leather py-2.5 px-4 rounded-md font-fantasy text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
              >
                <Download className="w-4 h-4 text-[#e8b85c]" />
                Baixar JPG
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
