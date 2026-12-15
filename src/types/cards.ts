export type CardType =
  | 'hero'
  | 'boss'
  | 'minion'
  | 'goblin'
  | 'loot'
  | 'spell'
  | 'potion'
  | 'room';

export type SkillType = 'strength' | 'agility' | 'intellect' | 'any';
export type EquipmentSlot = 'hand' | 'garb' | 'trinket';
export type LegendarySetType = 'bear' | 'lion' | 'panther' | 'phoenix' | 'custom';
export type RoomKind = 'action' | 'trap' | 'encounter';

export type TokenStyle =
  | 'white'
  | 'black'
  | 'red'
  | 'gold'
  | 'green'
  | 'grey-box'
  | 'orange-box';

export interface EffectToken {
  id: string;
  kind: 'icon' | 'text' | 'glyph';
  value: string; // iconId for 'icon', string for 'text', glyphId for 'glyph'
  style?: TokenStyle;
}

export interface ArtConfig {
  dataUrl: string | null;
  scale: number; // 100 = 100%
  offsetX: number; // -50 to 50
  offsetY: number; // -50 to 50
  bgColor: string;
}

export interface HeroCardData {
  name: string;
  subtitle: string;
  health: number;
  focus: number;
  speed: number;
  defense: number;
  strength: number;
  agility: number;
  intellect: number;
  spellLimit: number;
  trinketLimit: number;
  abilityName: string;
  abilityTrigger: EffectToken[];
  abilityCost: EffectToken[];
  abilityEffect: EffectToken[];
  adjustFocusCost: number;
  restHealth: number;
  restFocus: number;
  slot1Name: string;
  slot1ActionIcon: string;
  slot1Tokens: EffectToken[];
  slot2Name: string;
  slot2ActionIcon: string;
  slot2Cost: EffectToken[];
  slot2Tokens: EffectToken[];
}

export interface BossHeroSpace {
  id: string;
  label: string;
  tokens: EffectToken[];
  tone: 'neutral' | 'danger' | 'buff';
  isEntrance: boolean;
}

export interface BossCardData {
  name: string;
  health: number;
  altarSpaces: number[];
  speed: number;
  defense: number;
  meleeCounter: EffectToken[];
  missileCounter: EffectToken[];
  spellCounter: EffectToken[];
  enemyActionName: string;
  enemyActionLeft: EffectToken[];
  enemyActionRight: EffectToken[];
  torchEffectName: string;
  torchEffectLeft: EffectToken[];
  torchEffectRight: EffectToken[];
  heroSpaces: BossHeroSpace[]; // 6 spaces: 0=Left, 1-4=Bottom L->R, 5=Right
}

export interface MinionCardData {
  name: string;
  health: number;
  speed: number;
  defense: number;
  meleeCounter: EffectToken[];
  rangedCounter: EffectToken[];
  enemyActionTrigger: EffectToken[];
  enemyActionEffect: EffectToken[];
}

export interface GoblinCardData {
  name: string;
  speed: number;
  defense: number;
  counterTokens: EffectToken[];
  killReward: EffectToken[];
  enemyActionTrigger: EffectToken[];
  enemyActionEffect: EffectToken[];
}

export interface LootCardData {
  name: string;
  slot: EquipmentSlot;
  primaryMode: 'action' | 'passive';
  primaryActionIcon: string;
  primaryTokens: EffectToken[];
  hasSecondary: boolean;
  secondaryMode: 'passive' | 'trigger';
  secondaryTriggerIcon: string;
  secondaryTokens: EffectToken[];
  isLegendary: boolean;
  setAnimal: LegendarySetType;
  customSetImage: string | null;
  customSetBannerBg: string;
  customSetUseShieldFrame: boolean;
  customSetImageScale: number;
  setTriggerIcon: string; // 'none' or iconId
  setBonus2: EffectToken[];
  setBonus3: EffectToken[];
  setBonus4: EffectToken[];
}

export interface SpellCardData {
  name: string;
  rangeTokens: EffectToken[];
  skill: SkillType;
  targetNumber: number;
  focusCost: number;
  successTone: 'damage' | 'utility';
  successEffect: EffectToken[];
  hasFailure: boolean;
  failureTone: 'neutral' | 'damage';
  failureEffect: EffectToken[];
}

export interface PotionCardData {
  name: string;
  subtitle: string;
  hasPeril: boolean;
  perilTokens: EffectToken[];
  effectTokens: EffectToken[];
  showExpansionBadge: boolean;
}

export interface RoomCardData {
  name: string;
  showName: boolean;
  roomKind: RoomKind;
  exits: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
  };
  hasAltar: boolean;
  // Action room
  actionIcon: string;
  actionSkill: SkillType;
  actionTarget: number;
  actionSuccess: EffectToken[];
  actionHasFailure: boolean;
  actionFailure: EffectToken[];
  // Trap room
  trapSkill: SkillType;
  trapTarget: number;
  trapFailure: EffectToken[];
  disarmSkill: SkillType;
  disarmTarget: number;
  disarmReward: EffectToken[];
  // Encounter room
  encounterEnemy: 'goblin' | 'minion';
  encounterReveal: EffectToken[];
}

export interface CardState {
  type: CardType;
  art: ArtConfig;
  hero: HeroCardData;
  boss: BossCardData;
  minion: MinionCardData;
  goblin: GoblinCardData;
  loot: LootCardData;
  spell: SpellCardData;
  potion: PotionCardData;
  room: RoomCardData;
}
