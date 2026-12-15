import React from 'react';
import {
  Image as ImageIcon,
  Shield,
  Swords,
  Sparkles,
  Skull,
  DoorOpen,
  Crown,
  Upload,
  Trash2,
  RotateCcw,
  FlaskConical,
  AlertTriangle,
} from 'lucide-react';
import {
  ArtConfig,
  CardState,
  EffectToken,
  EquipmentSlot,
  LegendarySetType,
  RoomKind,
  SkillType,
} from '../../types/cards';
import { makeToken } from '../../data/icons';
import { AccordionSection } from './AccordionSection';
import { TokenSequenceEditor } from './TokenSequenceEditor';
import { NumberStepper } from './NumberStepper';

interface Props {
  state: CardState;
  onChange: React.Dispatch<React.SetStateAction<CardState>>;
}

const ACTION_ICON_CHOICES = [
  { id: 'action_melee', label: 'Ataque Corpo a Corpo' },
  { id: 'action_missile', label: 'Ataque à Distância' },
  { id: 'action_cast_spell', label: 'Conjurar Magia' },
  { id: 'free_action', label: 'Ação Livre (Estrela)' },
  { id: 'action_search', label: 'Procurar na Sala' },
  { id: 'action_disarm', label: 'Desarmar Armadilha' },
  { id: 'action_rest', label: 'Descansar' },
  { id: 'action_any', label: 'Qualquer Ação' },
  { id: 'action_one_time', label: 'Ação Extra (1x)' },
];

const SKILL_CHOICES: { value: SkillType; label: string }[] = [
  { value: 'strength', label: 'Força (Vermelho)' },
  { value: 'agility', label: 'Agilidade (Verde)' },
  { value: 'intellect', label: 'Intelecto (Roxo)' },
  { value: 'any', label: 'Qualquer Perícia (?)' },
];

type TokenSpec = Omit<EffectToken, 'id'>;

const mkTokens = (specs: TokenSpec[]): EffectToken[] =>
  specs.map((sp) => makeToken(sp.kind, sp.value, sp.style));

const OFFICIAL_PERIL_PRESETS: { label: string; tokens: TokenSpec[] }[] = [
  {
    label: 'Todos Heróis -2 Vida',
    tokens: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'text', value: '-2', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
    ],
  },
  {
    label: '+1 Goblin na Sala',
    tokens: [{ kind: 'icon', value: 'dungeon_add_goblin' }],
  },
  {
    label: 'Ativar Ações Inimigas',
    tokens: [{ kind: 'icon', value: 'enemy_action' }],
  },
  {
    label: 'Mover Todos p/ Entrada',
    tokens: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'glyph', value: 'move_hand' },
      { kind: 'glyph', value: 'room_arch' },
    ],
  },
];

const OFFICIAL_POTION_TEMPLATES: {
  id: string;
  label: string;
  name: string;
  peril: TokenSpec[];
  effect: TokenSpec[];
}[] = [
  {
    id: 'witchs_brew',
    label: "Witch's Brew",
    name: "Witch's Brew",
    peril: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'text', value: '-1', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
      { kind: 'text', value: '-2', style: 'white' },
      { kind: 'glyph', value: 'hollow_bolt' },
    ],
    effect: [
      { kind: 'text', value: '+3', style: 'red' },
      { kind: 'glyph', value: 'solid_heart' },
      { kind: 'text', value: '+5', style: 'gold' },
      { kind: 'glyph', value: 'solid_bolt' },
    ],
  },
  {
    id: 'healing_potion',
    label: 'Healing Potion',
    name: 'Healing Potion',
    peril: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'text', value: '-2', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
    ],
    effect: [
      { kind: 'text', value: 'MAX', style: 'red' },
      { kind: 'glyph', value: 'solid_heart' },
    ],
  },
  {
    id: 'magic_elixir',
    label: 'Magic Elixir',
    name: 'Magic Elixir',
    peril: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'text', value: '-3', style: 'white' },
      { kind: 'glyph', value: 'hollow_bolt' },
    ],
    effect: [
      { kind: 'text', value: 'MAX', style: 'gold' },
      { kind: 'glyph', value: 'solid_bolt' },
    ],
  },
  {
    id: 'bottle_energy',
    label: "Bottle o' Energy",
    name: "Bottle o' Energy",
    peril: [{ kind: 'icon', value: 'enemy_action' }],
    effect: [
      { kind: 'text', value: '+', style: 'black' },
      { kind: 'icon', value: 'attr_speed' },
      { kind: 'text', value: '+', style: 'black' },
      { kind: 'icon', value: 'action_any' },
    ],
  },
  {
    id: 'epic_mug',
    label: "Epic Mug o' Ale",
    name: "Epic Mug o' Ale",
    peril: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'glyph', value: 'move_hand' },
      { kind: 'glyph', value: 'room_arch' },
    ],
    effect: [
      { kind: 'text', value: '+3', style: 'red' },
      { kind: 'glyph', value: 'solid_heart' },
      { kind: 'text', value: '+5', style: 'black' },
      { kind: 'icon', value: 'attr_defense' },
    ],
  },
  {
    id: 'haste_draught',
    label: 'Haste Draught',
    name: 'Haste Draught',
    peril: [
      { kind: 'icon', value: 'target_all_heroes' },
      { kind: 'glyph', value: 'move_hand' },
      { kind: 'glyph', value: 'room_arch' },
    ],
    effect: [
      { kind: 'text', value: '+3', style: 'black' },
      { kind: 'icon', value: 'attr_speed' },
      { kind: 'icon', value: 'skill_agility' },
      { kind: 'text', value: '+5', style: 'grey-box' },
    ],
  },
  {
    id: 'mind_tonic',
    label: 'Mind Tonic',
    name: 'Mind Tonic',
    peril: [{ kind: 'icon', value: 'enemy_action' }],
    effect: [
      { kind: 'text', value: '+4', style: 'gold' },
      { kind: 'glyph', value: 'solid_bolt' },
      { kind: 'icon', value: 'skill_intellect' },
      { kind: 'text', value: '+5', style: 'grey-box' },
    ],
  },
  {
    id: 'strength_philter',
    label: 'Strength Philter',
    name: 'Strength Philter',
    peril: [{ kind: 'icon', value: 'dungeon_add_goblin' }],
    effect: [
      { kind: 'text', value: '+3', style: 'black' },
      { kind: 'icon', value: 'attr_defense' },
      { kind: 'icon', value: 'skill_strength' },
      { kind: 'text', value: '+5', style: 'grey-box' },
    ],
  },
];

const inputCls =
  'w-full h-10 sm:h-9 px-3 py-1.5 rounded-md bg-[#f8efe0] border border-[#9e794c] text-base sm:text-sm font-semibold text-[#26150a] placeholder:text-[#8c6e4b] shadow-[inset_0_1px_3px_rgba(64,38,14,0.16)] focus:outline-none focus:border-[#8f241e] focus:ring-1 focus:ring-[#8f241e]/35 transition-colors';
const labelCls = 'block text-xs font-bold text-[#3d2311] mb-1';

export const CardForms: React.FC<Props> = ({ state, onChange }) => {
  const updateArt = (patch: Partial<ArtConfig>) =>
    onChange((s) => ({ ...s, art: { ...s.art, ...patch } }));

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateArt({ dataUrl: reader.result, scale: 100, offsetX: 0, offsetY: 0 });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCustomSetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange((s) => ({
          ...s,
          loot: {
            ...s.loot,
            setAnimal: 'custom',
            customSetImage: reader.result as string,
          },
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-3.5">
      {/* SHARED ARTWORK UPLOAD ACCORDION */}
      <AccordionSection
        title="Ilustração de Fundo"
        subtitle="Fica atrás de todas as runas, trilhas e molduras"
        icon={<ImageIcon className="w-4 h-4" />}
        defaultOpen
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border-2 border-dashed border-[#8a5d29] bg-[#f7edd6] hover:bg-[#efe0be] text-[#3a200d] text-xs font-fantasy font-bold tracking-wide cursor-pointer transition-colors shadow-inner">
              <Upload className="w-4 h-4 text-[#8c201b]" />
              {state.art.dataUrl ? 'Trocar Ilustração' : 'Enviar Imagem (PNG, JPG, WebP)'}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            {state.art.dataUrl && (
              <button
                type="button"
                onClick={() => updateArt({ dataUrl: null })}
                className="p-2.5 rounded-md bg-[#8f211c]/15 hover:bg-[#8f211c]/25 text-[#7a1612] border border-[#8f211c]/45 cursor-pointer"
                title="Remover imagem"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelCls}>Zoom ({state.art.scale}%)</label>
              <input
                type="range"
                min={50}
                max={240}
                value={state.art.scale}
                onChange={(e) => updateArt({ scale: Number(e.target.value) })}
                className="guild-range w-full accent-[#8f211c]"
              />
            </div>
            <div>
              <label className={labelCls}>Posição X ({state.art.offsetX}%)</label>
              <input
                type="range"
                min={-50}
                max={50}
                value={state.art.offsetX}
                onChange={(e) => updateArt({ offsetX: Number(e.target.value) })}
                className="guild-range w-full accent-[#8f211c]"
              />
            </div>
            <div>
              <label className={labelCls}>Posição Y ({state.art.offsetY}%)</label>
              <input
                type="range"
                min={-50}
                max={50}
                value={state.art.offsetY}
                onChange={(e) => updateArt({ offsetY: Number(e.target.value) })}
                className="guild-range w-full accent-[#8f211c]"
              />
            </div>
          </div>

          {(state.art.scale !== 100 || state.art.offsetX !== 0 || state.art.offsetY !== 0) && (
            <button
              type="button"
              onClick={() => updateArt({ scale: 100, offsetX: 0, offsetY: 0 })}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7a1e18] hover:text-[#5c120d] py-1 cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Centralizar zoom e posição da arte
            </button>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#b59264]/40">
            <label className="text-xs italic text-[#54371c]">
              Cor de fundo (caso a imagem tenha transparência)
            </label>
            <input
              type="color"
              value={state.art.bgColor}
              onChange={(e) => updateArt({ bgColor: e.target.value })}
              className="w-11 h-9 sm:w-9 sm:h-7 rounded bg-transparent border border-[#8c673b] cursor-pointer"
            />
          </div>
        </div>
      </AccordionSection>

      {/* ==================== HERO MAT FORM ==================== */}
      {state.type === 'hero' && (
        <>
          <AccordionSection
            title="Crônica & Atributos do Herói"
            icon={<Shield className="w-4 h-4" />}
            defaultOpen
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Nome do Herói</label>
                <input
                  className={inputCls}
                  value={state.hero.name}
                  onChange={(e) =>
                    onChange((s) => ({ ...s, hero: { ...s.hero, name: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Raça / Classe</label>
                <input
                  className={inputCls}
                  value={state.hero.subtitle}
                  onChange={(e) =>
                    onChange((s) => ({ ...s, hero: { ...s.hero, subtitle: e.target.value } }))
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(
                [
                  ['health', 'Vida Máx (1–10)', 1, 10],
                  ['focus', 'Foco Máx (1–10)', 1, 10],
                  ['speed', 'Velocidade', 1, 8],
                  ['defense', 'Defesa', 1, 8],
                ] as const
              ).map(([field, lbl, min, max]) => (
                <div key={field}>
                  <label className={labelCls}>{lbl}</label>
                  <NumberStepper
                    ariaLabel={lbl}
                    min={min}
                    max={max}
                    value={state.hero[field]}
                    onChange={(next) =>
                      onChange((s) => ({
                        ...s,
                        hero: {
                          ...s.hero,
                          [field]: next,
                        },
                      }))
                    }
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {(
                [
                  ['strength', 'Dados Força'],
                  ['agility', 'Dados Agilidade'],
                  ['intellect', 'Dados Intelecto'],
                ] as const
              ).map(([field, lbl]) => (
                <div key={field}>
                  <label className={labelCls}>{lbl} (1–3)</label>
                  <select
                    className={inputCls}
                    value={state.hero[field]}
                    onChange={(e) =>
                      onChange((s) => ({
                        ...s,
                        hero: { ...s.hero, [field]: Number(e.target.value) },
                      }))
                    }
                  >
                    <option value={1}>1 Dado</option>
                    <option value={2}>2 Dados</option>
                    <option value={3}>3 Dados</option>
                  </select>
                </div>
              ))}
            </div>
          </AccordionSection>

          <AccordionSection
            title="Habilidade Única & Descanso"
            icon={<Sparkles className="w-4 h-4" />}
            defaultOpen
          >
            <div>
              <label className={labelCls}>Nome da Habilidade</label>
              <input
                className={inputCls}
                value={state.hero.abilityName}
                onChange={(e) =>
                  onChange((s) => ({
                    ...s,
                    hero: { ...s.hero, abilityName: e.target.value },
                  }))
                }
              />
            </div>
            <TokenSequenceEditor
              label="Ícones de Gatilho (antes dos dois pontos ':')"
              tokens={state.hero.abilityTrigger}
              onChange={(next) =>
                onChange((s) => ({ ...s, hero: { ...s.hero, abilityTrigger: next } }))
              }
            />
            <TokenSequenceEditor
              label="Custo (Chevron verde-oliva — vazio se gratuito)"
              tokens={state.hero.abilityCost}
              onChange={(next) =>
                onChange((s) => ({ ...s, hero: { ...s.hero, abilityCost: next } }))
              }
            />
            <TokenSequenceEditor
              label="Efeito da Habilidade"
              tokens={state.hero.abilityEffect}
              onChange={(next) =>
                onChange((s) => ({ ...s, hero: { ...s.hero, abilityEffect: next } }))
              }
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-[#b59264]/50">
              <div>
                <label className={labelCls}>Descanso (+Vida)</label>
                <NumberStepper
                  ariaLabel="Descanso (+Vida)"
                  min={0}
                  max={9}
                  value={state.hero.restHealth}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      hero: { ...s.hero, restHealth: next },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Descanso (+Foco)</label>
                <NumberStepper
                  ariaLabel="Descanso (+Foco)"
                  min={0}
                  max={9}
                  value={state.hero.restFocus}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      hero: { ...s.hero, restFocus: next },
                    }))
                  }
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className={labelCls}>Ajuste Dado (-Foco)</label>
                <NumberStepper
                  ariaLabel="Ajuste Dado (-Foco)"
                  min={1}
                  max={5}
                  value={state.hero.adjustFocusCost}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      hero: { ...s.hero, adjustFocusCost: next },
                    }))
                  }
                />
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            title="Equipamentos Iniciais de Mão"
            icon={<Swords className="w-4 h-4" />}
          >
            <div className="space-y-3 pb-3 border-b border-[#b59264]/50">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelCls}>Mão 1 — Nome</label>
                  <input
                    className={inputCls}
                    value={state.hero.slot1Name}
                    onChange={(e) =>
                      onChange((s) => ({ ...s, hero: { ...s.hero, slot1Name: e.target.value } }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Mão 1 — Escudo de Ação</label>
                  <select
                    className={inputCls}
                    value={state.hero.slot1ActionIcon}
                    onChange={(e) =>
                      onChange((s) => ({
                        ...s,
                        hero: { ...s.hero, slot1ActionIcon: e.target.value },
                      }))
                    }
                  >
                    {ACTION_ICON_CHOICES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <TokenSequenceEditor
                label="Mão 1 — Ícones"
                tokens={state.hero.slot1Tokens}
                onChange={(next) =>
                  onChange((s) => ({ ...s, hero: { ...s.hero, slot1Tokens: next } }))
                }
              />
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelCls}>Mão 2 — Nome</label>
                  <input
                    className={inputCls}
                    value={state.hero.slot2Name}
                    onChange={(e) =>
                      onChange((s) => ({ ...s, hero: { ...s.hero, slot2Name: e.target.value } }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Mão 2 — Escudo de Ação</label>
                  <select
                    className={inputCls}
                    value={state.hero.slot2ActionIcon}
                    onChange={(e) =>
                      onChange((s) => ({
                        ...s,
                        hero: { ...s.hero, slot2ActionIcon: e.target.value },
                      }))
                    }
                  >
                    {ACTION_ICON_CHOICES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <TokenSequenceEditor
                label="Mão 2 — Custo (Opcional)"
                tokens={state.hero.slot2Cost}
                onChange={(next) =>
                  onChange((s) => ({ ...s, hero: { ...s.hero, slot2Cost: next } }))
                }
              />
              <TokenSequenceEditor
                label="Mão 2 — Efeito"
                tokens={state.hero.slot2Tokens}
                onChange={(next) =>
                  onChange((s) => ({ ...s, hero: { ...s.hero, slot2Tokens: next } }))
                }
              />
            </div>
          </AccordionSection>
        </>
      )}

      {/* ==================== BOSS MAT FORM ==================== */}
      {state.type === 'boss' && (
        <>
          <AccordionSection
            title="Dados do Chefe & Trilha de Vida"
            icon={<Crown className="w-4 h-4" />}
            defaultOpen
          >
            <div>
              <label className={labelCls}>Nome do Chefe</label>
              <input
                className={inputCls}
                value={state.boss.name}
                onChange={(e) =>
                  onChange((s) => ({ ...s, boss: { ...s.boss, name: e.target.value } }))
                }
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Vida Máx (1–10)</label>
                <NumberStepper
                  ariaLabel="Vida Máxima do Chefe"
                  min={1}
                  max={10}
                  value={state.boss.health}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      boss: {
                        ...s.boss,
                        health: next,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Velocidade</label>
                <NumberStepper
                  ariaLabel="Velocidade do Chefe"
                  min={1}
                  max={8}
                  value={state.boss.speed}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      boss: { ...s.boss, speed: next },
                    }))
                  }
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className={labelCls}>Defesa</label>
                <NumberStepper
                  ariaLabel="Defesa do Chefe"
                  min={1}
                  max={12}
                  value={state.boss.defense}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      boss: { ...s.boss, defense: next },
                    }))
                  }
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Espaços com Selo de Altar (toque para marcar)</label>
              {state.boss.health <= 1 ? (
                <p className="text-xs italic text-[#6e4b25]">
                  Aumente a vida máxima para 2 ou mais para marcar selos de altar.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: state.boss.health - 1 }, (_, i) => i + 1).map((n) => {
                    const active = state.boss.altarSpaces.includes(n);
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() =>
                          onChange((s) => ({
                            ...s,
                            boss: {
                              ...s.boss,
                              altarSpaces: active
                                ? s.boss.altarSpaces.filter((x) => x !== n)
                                : [...s.boss.altarSpaces, n],
                            },
                          }))
                        }
                        className={`w-10 h-10 sm:w-8 sm:h-8 rounded font-fantasy font-bold text-xs border-2 cursor-pointer transition-colors touch-manipulation ${
                          active
                            ? 'bg-[#8f201b] text-[#fdebc8] border-[#d69f42]'
                            : 'bg-[#f8efe0] text-[#3a2210] border-[#9e794c] hover:border-[#6e491e]'
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </AccordionSection>

          <AccordionSection
            title="Contra-Ataques (Corpo a Corpo / Distância / Magia)"
            icon={<Swords className="w-4 h-4" />}
          >
            <TokenSequenceEditor
              label="Contra-Ataque Corpo a Corpo (Espada)"
              tokens={state.boss.meleeCounter}
              onChange={(next) =>
                onChange((s) => ({ ...s, boss: { ...s.boss, meleeCounter: next } }))
              }
            />
            <TokenSequenceEditor
              label="Contra-Ataque à Distância (Arco)"
              tokens={state.boss.missileCounter}
              onChange={(next) =>
                onChange((s) => ({ ...s, boss: { ...s.boss, missileCounter: next } }))
              }
            />
            <TokenSequenceEditor
              label="Contra-Ataque de Magia (Mão)"
              tokens={state.boss.spellCounter}
              onChange={(next) =>
                onChange((s) => ({ ...s, boss: { ...s.boss, spellCounter: next } }))
              }
            />
          </AccordionSection>

          <AccordionSection
            title="Ação de Inimigo & Efeito de Tocha"
            icon={<Skull className="w-4 h-4" />}
            defaultOpen
          >
            <div className="space-y-2.5 pb-3 border-b border-[#b59264]/50">
              <div>
                <label className={labelCls}>Nome da Ação de Inimigo</label>
                <input
                  className={inputCls}
                  value={state.boss.enemyActionName}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      boss: { ...s.boss, enemyActionName: e.target.value },
                    }))
                  }
                />
              </div>
              <TokenSequenceEditor
                label="Ação de Inimigo — Gatilho / Esquerda"
                tokens={state.boss.enemyActionLeft}
                onChange={(next) =>
                  onChange((s) => ({ ...s, boss: { ...s.boss, enemyActionLeft: next } }))
                }
              />
              <TokenSequenceEditor
                label="Ação de Inimigo — Efeito / Direita"
                tokens={state.boss.enemyActionRight}
                onChange={(next) =>
                  onChange((s) => ({ ...s, boss: { ...s.boss, enemyActionRight: next } }))
                }
              />
            </div>

            <div className="space-y-2.5">
              <div>
                <label className={labelCls}>Nome do Efeito da Face Tocha</label>
                <input
                  className={inputCls}
                  value={state.boss.torchEffectName}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      boss: { ...s.boss, torchEffectName: e.target.value },
                    }))
                  }
                />
              </div>
              <TokenSequenceEditor
                label="Efeito Tocha — Condição / Esquerda"
                tokens={state.boss.torchEffectLeft}
                onChange={(next) =>
                  onChange((s) => ({ ...s, boss: { ...s.boss, torchEffectLeft: next } }))
                }
              />
              <TokenSequenceEditor
                label="Efeito Tocha — Dano / Direita"
                tokens={state.boss.torchEffectRight}
                onChange={(next) =>
                  onChange((s) => ({ ...s, boss: { ...s.boss, torchEffectRight: next } }))
                }
              />
            </div>
          </AccordionSection>

          <AccordionSection
            title="6 Espaços de Herói do Covil"
            subtitle="Configure efeitos e qual espaço é a Entrada do Covil"
            icon={<DoorOpen className="w-4 h-4" />}
          >
            <div className="space-y-3">
              {state.boss.heroSpaces.map((sp, idx) => (
                <div
                  key={sp.id}
                  className="p-2.5 rounded-md bg-[#efe0be] border border-[#a98456] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-fantasy text-xs font-bold text-[#6e1c16]">
                      {sp.label}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={sp.tone}
                        onChange={(e) =>
                          onChange((s) => {
                            const next = [...s.boss.heroSpaces];
                            next[idx] = {
                              ...next[idx],
                              tone: e.target.value as 'neutral' | 'danger' | 'buff',
                            };
                            return { ...s, boss: { ...s.boss, heroSpaces: next } };
                          })
                        }
                        className="px-2.5 py-1.5 sm:py-0.5 rounded bg-[#f8efe0] border border-[#9e794c] text-sm sm:text-xs font-semibold text-[#2b180b]"
                      >
                        <option value="neutral">Caixa Cinza</option>
                        <option value="danger">Caixa Vermelha</option>
                      </select>
                      {idx >= 1 && idx <= 4 && (
                        <label className="inline-flex items-center gap-1.5 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                          <input
                            type="radio"
                            name="bossEntrance"
                            className="w-4 h-4 accent-[#8f211c]"
                            checked={sp.isEntrance}
                            onChange={() =>
                              onChange((s) => ({
                                ...s,
                                boss: {
                                  ...s.boss,
                                  heroSpaces: s.boss.heroSpaces.map((x, i) => ({
                                    ...x,
                                    isEntrance: i === idx,
                                  })),
                                },
                              }))
                            }
                          />
                          Entrada
                        </label>
                      )}
                    </div>
                  </div>
                  <TokenSequenceEditor
                    label="Efeito do Espaço"
                    tokens={sp.tokens}
                    onChange={(toks) =>
                      onChange((s) => {
                        const next = [...s.boss.heroSpaces];
                        next[idx] = { ...next[idx], tokens: toks };
                        return { ...s, boss: { ...s.boss, heroSpaces: next } };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </AccordionSection>
        </>
      )}

      {/* ==================== MINION FORM ==================== */}
      {state.type === 'minion' && (
        <>
          <AccordionSection
            title="Atributos do Minion"
            icon={<Skull className="w-4 h-4" />}
            defaultOpen
          >
            <div>
              <label className={labelCls}>Nome do Minion</label>
              <input
                className={inputCls}
                value={state.minion.name}
                onChange={(e) =>
                  onChange((s) => ({ ...s, minion: { ...s.minion, name: e.target.value } }))
                }
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Vida Máx (1–10)</label>
                <NumberStepper
                  ariaLabel="Vida Máxima do Minion"
                  min={1}
                  max={10}
                  value={state.minion.health}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      minion: {
                        ...s.minion,
                        health: next,
                      },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Velocidade</label>
                <NumberStepper
                  ariaLabel="Velocidade do Minion"
                  min={1}
                  max={8}
                  value={state.minion.speed}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      minion: { ...s.minion, speed: next },
                    }))
                  }
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className={labelCls}>Defesa</label>
                <NumberStepper
                  ariaLabel="Defesa do Minion"
                  min={1}
                  max={10}
                  value={state.minion.defense}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      minion: { ...s.minion, defense: next },
                    }))
                  }
                />
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            title="Contra-Ataques & Ação de Inimigo"
            icon={<Swords className="w-4 h-4" />}
            defaultOpen
          >
            <TokenSequenceEditor
              label="Contra-Ataque Corpo a Corpo (Espada)"
              tokens={state.minion.meleeCounter}
              onChange={(next) =>
                onChange((s) => ({ ...s, minion: { ...s.minion, meleeCounter: next } }))
              }
            />
            <TokenSequenceEditor
              label="Contra-Ataque Distância / Magia (Arco + Mão)"
              tokens={state.minion.rangedCounter}
              onChange={(next) =>
                onChange((s) => ({ ...s, minion: { ...s.minion, rangedCounter: next } }))
              }
            />
            <TokenSequenceEditor
              label="Ação de Inimigo — Movimento / Alvo (Barra Branca)"
              tokens={state.minion.enemyActionTrigger}
              onChange={(next) =>
                onChange((s) => ({
                  ...s,
                  minion: { ...s.minion, enemyActionTrigger: next },
                }))
              }
            />
            <TokenSequenceEditor
              label="Ação de Inimigo — Dano / Efeito (Barra Vermelha)"
              tokens={state.minion.enemyActionEffect}
              onChange={(next) =>
                onChange((s) => ({
                  ...s,
                  minion: { ...s.minion, enemyActionEffect: next },
                }))
              }
            />
          </AccordionSection>
        </>
      )}

      {/* ==================== GOBLIN FORM ==================== */}
      {state.type === 'goblin' && (
        <>
          <AccordionSection
            title="Atributos do Goblin"
            icon={<Skull className="w-4 h-4" />}
            defaultOpen
          >
            <div>
              <label className={labelCls}>Nome do Goblin</label>
              <input
                className={inputCls}
                value={state.goblin.name}
                onChange={(e) =>
                  onChange((s) => ({ ...s, goblin: { ...s.goblin, name: e.target.value } }))
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Velocidade</label>
                <NumberStepper
                  ariaLabel="Velocidade do Goblin"
                  min={1}
                  max={8}
                  value={state.goblin.speed}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      goblin: { ...s.goblin, speed: next },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Defesa (1 golpe)</label>
                <NumberStepper
                  ariaLabel="Defesa do Goblin"
                  min={1}
                  max={10}
                  value={state.goblin.defense}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      goblin: { ...s.goblin, defense: next },
                    }))
                  }
                />
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            title="Contra-Ataque, Recompensa & Ação"
            icon={<Swords className="w-4 h-4" />}
            defaultOpen
          >
            <TokenSequenceEditor
              label="Contra-Ataque (padrão: +1 × Goblin)"
              tokens={state.goblin.counterTokens}
              onChange={(next) =>
                onChange((s) => ({ ...s, goblin: { ...s.goblin, counterTokens: next } }))
              }
            />
            <TokenSequenceEditor
              label="Recompensa ao Abater"
              tokens={state.goblin.killReward}
              onChange={(next) =>
                onChange((s) => ({ ...s, goblin: { ...s.goblin, killReward: next } }))
              }
            />
            <TokenSequenceEditor
              label="Ação de Inimigo — Movimento / Alvo (Barra Branca)"
              tokens={state.goblin.enemyActionTrigger}
              onChange={(next) =>
                onChange((s) => ({
                  ...s,
                  goblin: { ...s.goblin, enemyActionTrigger: next },
                }))
              }
            />
            <TokenSequenceEditor
              label="Ação de Inimigo — Dano / Efeito (Barra Vermelha)"
              tokens={state.goblin.enemyActionEffect}
              onChange={(next) =>
                onChange((s) => ({
                  ...s,
                  goblin: { ...s.goblin, enemyActionEffect: next },
                }))
              }
            />
          </AccordionSection>
        </>
      )}

      {/* ==================== LOOT / LEGENDARY FORM ==================== */}
      {state.type === 'loot' && (
        <>
          <AccordionSection
            title="Informações do Saque"
            icon={<Shield className="w-4 h-4" />}
            defaultOpen
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Nome do Item</label>
                <input
                  className={inputCls}
                  value={state.loot.name}
                  onChange={(e) =>
                    onChange((s) => ({ ...s, loot: { ...s.loot, name: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Slot de Equipamento</label>
                <select
                  className={inputCls}
                  value={state.loot.slot}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      loot: { ...s.loot, slot: e.target.value as EquipmentSlot },
                    }))
                  }
                >
                  <option value="hand">Mão (Hand)</option>
                  <option value="garb">Traje (Garb)</option>
                  <option value="trinket">Amuleto (Trinket)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div>
                <label className={labelCls}>Tipo de Efeito Principal</label>
                <select
                  className={inputCls}
                  value={state.loot.primaryMode}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      loot: {
                        ...s.loot,
                        primaryMode: e.target.value as 'action' | 'passive',
                      },
                    }))
                  }
                >
                  <option value="action">Com Escudo de Ação</option>
                  <option value="passive">Passivo (Caixa Simples)</option>
                </select>
              </div>
              {state.loot.primaryMode === 'action' && (
                <div>
                  <label className={labelCls}>Escudo de Ação</label>
                  <select
                    className={inputCls}
                    value={state.loot.primaryActionIcon}
                    onChange={(e) =>
                      onChange((s) => ({
                        ...s,
                        loot: { ...s.loot, primaryActionIcon: e.target.value },
                      }))
                    }
                  >
                    {ACTION_ICON_CHOICES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <TokenSequenceEditor
              label="Ícones do Efeito Principal"
              tokens={state.loot.primaryTokens}
              onChange={(next) =>
                onChange((s) => ({ ...s, loot: { ...s.loot, primaryTokens: next } }))
              }
            />

            <div className="pt-2 border-t border-[#b59264]/50 space-y-2.5">
              <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={state.loot.hasSecondary}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      loot: { ...s.loot, hasSecondary: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-[#8f211c]"
                />
                Adicionar Segunda Caixa de Efeito
              </label>

              {state.loot.hasSecondary && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className={labelCls}>Formato</label>
                      <select
                        className={inputCls}
                        value={state.loot.secondaryMode}
                        onChange={(e) =>
                          onChange((s) => ({
                            ...s,
                            loot: {
                              ...s.loot,
                              secondaryMode: e.target.value as 'passive' | 'trigger',
                            },
                          }))
                        }
                      >
                        <option value="passive">Passivo (Caixa Simples)</option>
                        <option value="trigger">Gatilho ([Ícone] : [Efeito])</option>
                      </select>
                    </div>
                    {state.loot.secondaryMode === 'trigger' && (
                      <div>
                        <label className={labelCls}>Ícone Gatilho</label>
                        <select
                          className={inputCls}
                          value={state.loot.secondaryTriggerIcon}
                          onChange={(e) =>
                            onChange((s) => ({
                              ...s,
                              loot: { ...s.loot, secondaryTriggerIcon: e.target.value },
                            }))
                          }
                        >
                          {ACTION_ICON_CHOICES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                  <TokenSequenceEditor
                    label="Ícones do Efeito Secundário"
                    tokens={state.loot.secondaryTokens}
                    onChange={(next) =>
                      onChange((s) => ({ ...s, loot: { ...s.loot, secondaryTokens: next } }))
                    }
                  />
                </>
              )}
            </div>
          </AccordionSection>

          <AccordionSection
            title="Conjunto Lendário (Barra Inferior)"
            subtitle="Use um dos 4 conjuntos oficiais ou crie o seu com imagem e bônus próprios"
            icon={<Crown className="w-4 h-4" />}
          >
            <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#7a1e18] cursor-pointer touch-manipulation">
              <input
                type="checkbox"
                checked={state.loot.isLegendary}
                onChange={(e) =>
                  onChange((s) => ({
                    ...s,
                    loot: { ...s.loot, isLegendary: e.target.checked },
                  }))
                }
                className="w-4 h-4 accent-[#8f211c]"
              />
              Ativar Barra de Conjunto Lendário
            </label>

            {state.loot.isLegendary && (
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className={labelCls}>Emblema do Conjunto</label>
                    <select
                      className={inputCls}
                      value={state.loot.setAnimal}
                      onChange={(e) =>
                        onChange((s) => ({
                          ...s,
                          loot: {
                            ...s.loot,
                            setAnimal: e.target.value as LegendarySetType,
                          },
                        }))
                      }
                    >
                      <option value="bear">Urso (Oficial)</option>
                      <option value="lion">Leão (Oficial)</option>
                      <option value="panther">Pantera (Oficial)</option>
                      <option value="phoenix">Fênix (Oficial)</option>
                      <option value="custom">Personalizado (Enviar Imagem)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Ícone Gatilho do Set</label>
                    <select
                      className={inputCls}
                      value={state.loot.setTriggerIcon}
                      onChange={(e) =>
                        onChange((s) => ({
                          ...s,
                          loot: { ...s.loot, setTriggerIcon: e.target.value },
                        }))
                      }
                    >
                      <option value="none">Nenhum (Bônus Passivo)</option>
                      {ACTION_ICON_CHOICES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                      <option value="skill_strength">Teste de Força</option>
                      <option value="skill_agility">Teste de Agilidade</option>
                      <option value="skill_intellect">Teste de Intelecto</option>
                      <option value="skill_any">Qualquer Perícia</option>
                    </select>
                  </div>
                </div>

                {/* Custom Legendary Set Image Upload & Shield Options */}
                <div className="p-2.5 rounded-md bg-[#efe0be] border border-[#a98456] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-fantasy text-xs font-bold text-[#5c1d18]">
                      Imagem Personalizada do Conjunto
                    </span>
                    {state.loot.setAnimal !== 'custom' && (
                      <span className="text-[11px] italic text-[#6c4b27]">
                        (Enviar ativa o modo personalizado)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md border-2 border-dashed border-[#8a5d29] bg-[#f8efe0] hover:bg-[#f2e2c4] text-[#3a200d] text-xs font-fantasy font-bold cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5 text-[#8c201b]" />
                      {state.loot.customSetImage
                        ? 'Trocar Imagem do Conjunto'
                        : 'Enviar Imagem do Conjunto'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCustomSetUpload}
                        className="hidden"
                      />
                    </label>
                    {state.loot.customSetImage && (
                      <button
                        type="button"
                        onClick={() =>
                          onChange((s) => ({
                            ...s,
                            loot: { ...s.loot, customSetImage: null },
                          }))
                        }
                        className="p-2 rounded-md bg-[#8f211c]/15 hover:bg-[#8f211c]/25 text-[#7a1612] border border-[#8f211c]/45 cursor-pointer"
                        title="Remover imagem do conjunto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {state.loot.setAnimal === 'custom' && (
                    <div className="space-y-2 pt-1">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                          <input
                            type="checkbox"
                            checked={state.loot.customSetUseShieldFrame}
                            onChange={(e) =>
                              onChange((s) => ({
                                ...s,
                                loot: {
                                  ...s.loot,
                                  customSetUseShieldFrame: e.target.checked,
                                },
                              }))
                            }
                            className="w-4 h-4 accent-[#8f211c]"
                          />
                          Moldura de estandarte
                        </label>
                        {state.loot.customSetUseShieldFrame && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#3d2311]">Cor:</span>
                            <input
                              type="color"
                              value={state.loot.customSetBannerBg}
                              onChange={(e) =>
                                onChange((s) => ({
                                  ...s,
                                  loot: {
                                    ...s.loot,
                                    customSetBannerBg: e.target.value,
                                  },
                                }))
                              }
                              className="w-9 h-8 sm:w-7 sm:h-6 rounded bg-transparent border border-[#8c673b] cursor-pointer"
                            />
                          </div>
                        )}
                      </div>

                      <div>
                        <label className={labelCls}>
                          Tamanho do Emblema ({state.loot.customSetImageScale}%)
                        </label>
                        <input
                          type="range"
                          min={40}
                          max={160}
                          value={state.loot.customSetImageScale}
                          onChange={(e) =>
                            onChange((s) => ({
                              ...s,
                              loot: {
                                ...s.loot,
                                customSetImageScale: Number(e.target.value),
                              },
                            }))
                          }
                          className="guild-range w-full accent-[#8f211c]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <TokenSequenceEditor
                  label="Bônus (2 Peças ••)"
                  tokens={state.loot.setBonus2}
                  onChange={(next) =>
                    onChange((s) => ({ ...s, loot: { ...s.loot, setBonus2: next } }))
                  }
                />
                <TokenSequenceEditor
                  label="Bônus (3 Peças •••)"
                  tokens={state.loot.setBonus3}
                  onChange={(next) =>
                    onChange((s) => ({ ...s, loot: { ...s.loot, setBonus3: next } }))
                  }
                />
                <TokenSequenceEditor
                  label="Bônus (4 Peças ••••)"
                  tokens={state.loot.setBonus4}
                  onChange={(next) =>
                    onChange((s) => ({ ...s, loot: { ...s.loot, setBonus4: next } }))
                  }
                />
              </div>
            )}
          </AccordionSection>
        </>
      )}

      {/* ==================== SPELL FORM ==================== */}
      {state.type === 'spell' && (
        <>
          <AccordionSection
            title="Conjuração & Teste de Perícia"
            icon={<Sparkles className="w-4 h-4" />}
            defaultOpen
          >
            <div>
              <label className={labelCls}>Nome da Magia</label>
              <input
                className={inputCls}
                value={state.spell.name}
                onChange={(e) =>
                  onChange((s) => ({ ...s, spell: { ...s.spell, name: e.target.value } }))
                }
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label className={labelCls}>Perícia</label>
                <select
                  className={inputCls}
                  value={state.spell.skill}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      spell: { ...s.spell, skill: e.target.value as SkillType },
                    }))
                  }
                >
                  {SKILL_CHOICES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Alvo do Dado</label>
                <NumberStepper
                  ariaLabel="Alvo do Dado da Magia"
                  min={2}
                  max={12}
                  value={state.spell.targetNumber}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      spell: { ...s.spell, targetNumber: next },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Custo de Foco</label>
                <NumberStepper
                  ariaLabel="Custo de Foco da Magia"
                  min={0}
                  max={9}
                  value={state.spell.focusCost}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      spell: { ...s.spell, focusCost: next },
                    }))
                  }
                />
              </div>
            </div>

            <TokenSequenceEditor
              label="Alcance / Trajeto (ex: 2 + Qualquer Caminho)"
              tokens={state.spell.rangeTokens}
              onChange={(next) =>
                onChange((s) => ({ ...s, spell: { ...s.spell, rangeTokens: next } }))
              }
            />
          </AccordionSection>

          <AccordionSection
            title="Sucesso (✓) e Falha (✗)"
            icon={<Swords className="w-4 h-4" />}
            defaultOpen
          >
            <div>
              <label className={labelCls}>Cor da Caixa de Sucesso</label>
              <select
                className={inputCls}
                value={state.spell.successTone}
                onChange={(e) =>
                  onChange((s) => ({
                    ...s,
                    spell: {
                      ...s.spell,
                      successTone: e.target.value as 'damage' | 'utility',
                    },
                  }))
                }
              >
                <option value="damage">Vermelho (Dano / Ofensiva)</option>
                <option value="utility">Cinza Claro (Buff / Utilidade)</option>
              </select>
            </div>
            <TokenSequenceEditor
              label="Efeito de Sucesso (✓)"
              tokens={state.spell.successEffect}
              onChange={(next) =>
                onChange((s) => ({ ...s, spell: { ...s.spell, successEffect: next } }))
              }
            />

            <div className="pt-2 border-t border-[#b59264]/50 space-y-2.5">
              <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={state.spell.hasFailure}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      spell: { ...s.spell, hasFailure: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-[#8f211c]"
                />
                Possui Penalidade em caso de Falha (✗)
              </label>

              {state.spell.hasFailure && (
                <>
                  <div>
                    <label className={labelCls}>Cor da Caixa de Falha</label>
                    <select
                      className={inputCls}
                      value={state.spell.failureTone}
                      onChange={(e) =>
                        onChange((s) => ({
                          ...s,
                          spell: {
                            ...s.spell,
                            failureTone: e.target.value as 'neutral' | 'damage',
                          },
                        }))
                      }
                    >
                      <option value="neutral">Cinza (Tocha / Goblin)</option>
                      <option value="damage">Vermelho (Dano)</option>
                    </select>
                  </div>
                  <TokenSequenceEditor
                    label="Efeito de Falha (✗)"
                    tokens={state.spell.failureEffect}
                    onChange={(next) =>
                      onChange((s) => ({
                        ...s,
                        spell: { ...s.spell, failureEffect: next },
                      }))
                    }
                  />
                </>
              )}
            </div>
          </AccordionSection>
        </>
      )}

      {/* ==================== POTION FORM ==================== */}
      {state.type === 'potion' && (
        <>
          <AccordionSection
            title="Identidade da Poção & Modelos"
            subtitle="Potions & Perils — ocupa slot de magia (máx. 2 poções)"
            icon={<FlaskConical className="w-4 h-4" />}
            defaultOpen
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Nome da Poção</label>
                <input
                  className={inputCls}
                  value={state.potion.name}
                  onChange={(e) =>
                    onChange((s) => ({ ...s, potion: { ...s.potion, name: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Subtítulo / Tradução (Opcional)</label>
                <input
                  className={inputCls}
                  placeholder="ex: (Poção da Bruxa)"
                  value={state.potion.subtitle}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      potion: { ...s.potion, subtitle: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
              <input
                type="checkbox"
                checked={state.potion.showExpansionBadge}
                onChange={(e) =>
                  onChange((s) => ({
                    ...s,
                    potion: { ...s.potion, showExpansionBadge: e.target.checked },
                  }))
                }
                className="w-4 h-4 accent-[#8f211c]"
              />
              Exibir selo da mini-expansão (P) no topo direito
            </label>

            <div className="pt-2 border-t border-[#b59264]/50 space-y-1.5">
              <span className={labelCls}>Carregar Receita Oficial (Referência Rápida)</span>
              <div className="flex flex-wrap gap-1.5">
                {OFFICIAL_POTION_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() =>
                      onChange((s) => ({
                        ...s,
                        potion: {
                          ...s.potion,
                          name: tpl.name,
                          hasPeril: true,
                          perilTokens: mkTokens(tpl.peril),
                          effectTokens: mkTokens(tpl.effect),
                        },
                      }))
                    }
                    className="px-2.5 py-1.5 sm:py-1 rounded bg-[#f7edd6] hover:bg-[#ead8b1] border border-[#9e794c] text-xs font-bold text-[#3d1a42] transition-colors cursor-pointer touch-manipulation"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            title="Risco / Maldição ao Revelar (!)"
            subtitle="Efeito negativo resolvido imediatamente quando a poção é revelada"
            icon={<AlertTriangle className="w-4 h-4" />}
            defaultOpen
          >
            <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#5c1a63] cursor-pointer touch-manipulation">
              <input
                type="checkbox"
                checked={state.potion.hasPeril}
                onChange={(e) =>
                  onChange((s) => ({
                    ...s,
                    potion: { ...s.potion, hasPeril: e.target.checked },
                  }))
                }
                className="w-4 h-4 accent-[#8f211c]"
              />
              Ativar Barra de Risco no Topo da Carta
            </label>

            {state.potion.hasPeril && (
              <div className="space-y-2.5">
                <div>
                  <span className={labelCls}>Atalhos dos 4 Riscos Oficiais do Manual</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {OFFICIAL_PERIL_PRESETS.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() =>
                          onChange((s) => ({
                            ...s,
                            potion: { ...s.potion, perilTokens: mkTokens(p.tokens) },
                          }))
                        }
                        className="px-2.5 py-2 sm:py-1.5 rounded bg-[#efe0be] hover:bg-[#e4cf9f] border border-[#a98456] text-left text-xs font-bold text-[#3a1740] transition-colors cursor-pointer touch-manipulation"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <TokenSequenceEditor
                  label="Ícones do Risco (Barra Roxa Superior)"
                  tokens={state.potion.perilTokens}
                  onChange={(next) =>
                    onChange((s) => ({ ...s, potion: { ...s.potion, perilTokens: next } }))
                  }
                />
              </div>
            )}
          </AccordionSection>

          <AccordionSection
            title="Ação Livre — Tomar a Bebida"
            subtitle="Benefício imediato no seu turno (uso único — descartada após beber)"
            icon={<Sparkles className="w-4 h-4" />}
            defaultOpen
          >
            <p className="text-xs italic text-[#54371c] bg-[#efe0be]/80 border border-[#b59264]/60 rounded px-2.5 py-2 leading-relaxed">
              Como <strong>Ação Livre</strong> no seu turno, o herói bebe a poção para ganhar vida/foco,
              modificar atributos/perícias até o fim do turno ou obter ações extras, e depois a descarta do jogo.
            </p>
            <TokenSequenceEditor
              label="Efeito ao Beber a Poção (Caixa Cinza Inferior)"
              tokens={state.potion.effectTokens}
              onChange={(next) =>
                onChange((s) => ({ ...s, potion: { ...s.potion, effectTokens: next } }))
              }
            />
          </AccordionSection>
        </>
      )}

      {/* ==================== DUNGEON ROOM FORM ==================== */}
      {state.type === 'room' && (
        <>
          <AccordionSection
            title="Estrutura da Sala & Corredores"
            icon={<DoorOpen className="w-4 h-4" />}
            defaultOpen
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Tipo de Sala</label>
                <select
                  className={inputCls}
                  value={state.room.roomKind}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      room: { ...s.room, roomKind: e.target.value as RoomKind },
                    }))
                  }
                >
                  <option value="trap">Armadilha + Desarme (ex: Buzzsaw)</option>
                  <option value="action">Ação / Busca (ex: Armory)</option>
                  <option value="encounter">Encontro Goblin / Minion</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Nome da Sala (Opcional)</label>
                <input
                  className={inputCls}
                  value={state.room.name}
                  onChange={(e) =>
                    onChange((s) => ({ ...s, room: { ...s.room, name: e.target.value } }))
                  }
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={state.room.showName}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      room: { ...s.room, showName: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-[#8f211c]"
                />
                Exibir Nome na Carta
              </label>
              <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  checked={state.room.hasAltar}
                  onChange={(e) =>
                    onChange((s) => ({
                      ...s,
                      room: { ...s.room, hasAltar: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-[#8f211c]"
                />
                Selo de Altar (Ato 2)
              </label>
            </div>

            <div>
              <label className={labelCls}>Saídas / Corredores Abertos</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    ['top', 'Cima'],
                    ['right', 'Direita'],
                    ['bottom', 'Baixo'],
                    ['left', 'Esquerda'],
                  ] as const
                ).map(([side, lbl]) => {
                  const open = state.room.exits[side];
                  return (
                    <button
                      key={side}
                      type="button"
                      onClick={() =>
                        onChange((s) => ({
                          ...s,
                          room: {
                            ...s.room,
                            exits: { ...s.room.exits, [side]: !open },
                          },
                        }))
                      }
                      className={`py-2.5 sm:py-1.5 rounded text-xs font-bold border-2 cursor-pointer transition-colors touch-manipulation ${
                        open
                          ? 'bg-[#2a5934] text-[#f4f0dc] border-[#1b3d22]'
                          : 'bg-[#e6d2ab] text-[#5e4326] border-[#9e7a4c]'
                      }`}
                    >
                      {lbl}: {open ? 'Aberto' : 'Parede'}
                    </button>
                  );
                })}
              </div>
            </div>
          </AccordionSection>

          <AccordionSection
            title="Testes e Efeitos da Sala"
            icon={<Sparkles className="w-4 h-4" />}
            defaultOpen
          >
            {state.room.roomKind === 'trap' && (
              <div className="space-y-3">
                <div className="p-2.5 rounded-md bg-[#efe0be] border border-[#a98456] space-y-2.5">
                  <div className="font-fantasy text-xs font-bold text-[#8a1c17]">
                    Lado Esquerdo — Armadilha (!)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className={labelCls}>Perícia</label>
                      <select
                        className={inputCls}
                        value={state.room.trapSkill}
                        onChange={(e) =>
                          onChange((s) => ({
                            ...s,
                            room: { ...s.room, trapSkill: e.target.value as SkillType },
                          }))
                        }
                      >
                        {SKILL_CHOICES.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Alvo do Dado</label>
                      <NumberStepper
                        ariaLabel="Alvo do Dado da Armadilha"
                        min={2}
                        max={12}
                        value={state.room.trapTarget}
                        onChange={(next) =>
                          onChange((s) => ({
                            ...s,
                            room: { ...s.room, trapTarget: next },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <TokenSequenceEditor
                    label="Dano / Falha da Armadilha (✗)"
                    tokens={state.room.trapFailure}
                    onChange={(next) =>
                      onChange((s) => ({ ...s, room: { ...s.room, trapFailure: next } }))
                    }
                  />
                </div>

                <div className="p-2.5 rounded-md bg-[#efe0be] border border-[#a98456] space-y-2.5">
                  <div className="font-fantasy text-xs font-bold text-[#1d4c6b]">
                    Lado Direito — Desarmar Armadilha
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className={labelCls}>Perícia</label>
                      <select
                        className={inputCls}
                        value={state.room.disarmSkill}
                        onChange={(e) =>
                          onChange((s) => ({
                            ...s,
                            room: { ...s.room, disarmSkill: e.target.value as SkillType },
                          }))
                        }
                      >
                        {SKILL_CHOICES.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Alvo do Dado</label>
                      <NumberStepper
                        ariaLabel="Alvo do Dado para Desarmar"
                        min={2}
                        max={12}
                        value={state.room.disarmTarget}
                        onChange={(next) =>
                          onChange((s) => ({
                            ...s,
                            room: { ...s.room, disarmTarget: next },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <TokenSequenceEditor
                    label="Recompensa ao Desarmar (✓)"
                    tokens={state.room.disarmReward}
                    onChange={(next) =>
                      onChange((s) => ({ ...s, room: { ...s.room, disarmReward: next } }))
                    }
                  />
                </div>
              </div>
            )}

            {state.room.roomKind === 'action' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className={labelCls}>Ação</label>
                    <select
                      className={inputCls}
                      value={state.room.actionIcon}
                      onChange={(e) =>
                        onChange((s) => ({
                          ...s,
                          room: { ...s.room, actionIcon: e.target.value },
                        }))
                      }
                    >
                      <option value="free_action">Ação Livre</option>
                      <option value="action_search">Procurar</option>
                      <option value="action_disarm">Desarmar</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Perícia</label>
                    <select
                      className={inputCls}
                      value={state.room.actionSkill}
                      onChange={(e) =>
                        onChange((s) => ({
                          ...s,
                          room: { ...s.room, actionSkill: e.target.value as SkillType },
                        }))
                      }
                    >
                      {SKILL_CHOICES.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Alvo</label>
                    <NumberStepper
                      ariaLabel="Alvo da Ação da Sala"
                      min={2}
                      max={12}
                      value={state.room.actionTarget}
                      onChange={(next) =>
                        onChange((s) => ({
                          ...s,
                          room: { ...s.room, actionTarget: next },
                        }))
                      }
                    />
                  </div>
                </div>

                <TokenSequenceEditor
                  label="Recompensa de Sucesso (✓)"
                  tokens={state.room.actionSuccess}
                  onChange={(next) =>
                    onChange((s) => ({ ...s, room: { ...s.room, actionSuccess: next } }))
                  }
                />

                <label className="inline-flex items-center gap-2 py-1 text-xs font-bold text-[#3d2311] cursor-pointer touch-manipulation">
                  <input
                    type="checkbox"
                    checked={state.room.actionHasFailure}
                    onChange={(e) =>
                      onChange((s) => ({
                        ...s,
                        room: { ...s.room, actionHasFailure: e.target.checked },
                      }))
                    }
                    className="w-4 h-4 accent-[#8f211c]"
                  />
                  Possui Penalidade em Falha (✗)
                </label>

                {state.room.actionHasFailure && (
                  <TokenSequenceEditor
                    label="Penalidade de Falha (✗)"
                    tokens={state.room.actionFailure}
                    onChange={(next) =>
                      onChange((s) => ({
                        ...s,
                        room: { ...s.room, actionFailure: next },
                      }))
                    }
                  />
                )}
              </div>
            )}

            {state.room.roomKind === 'encounter' && (
              <div className="space-y-3">
                <div>
                  <label className={labelCls}>Tipo de Encontro</label>
                  <select
                    className={inputCls}
                    value={state.room.encounterEnemy}
                    onChange={(e) =>
                      onChange((s) => ({
                        ...s,
                        room: {
                          ...s.room,
                          encounterEnemy: e.target.value as 'goblin' | 'minion',
                        },
                      }))
                    }
                  >
                    <option value="goblin">Encontro de Goblin (+1 Goblin)</option>
                    <option value="minion">Encontro de Minion (+1 Minion)</option>
                  </select>
                </div>
                <TokenSequenceEditor
                  label="Efeito ao Revelar Sala"
                  tokens={state.room.encounterReveal}
                  onChange={(next) =>
                    onChange((s) => ({
                      ...s,
                      room: { ...s.room, encounterReveal: next },
                    }))
                  }
                />
              </div>
            )}
          </AccordionSection>
        </>
      )}
    </div>
  );
};
