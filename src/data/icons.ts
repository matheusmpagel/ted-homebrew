import { EffectToken, TokenStyle } from '../types/cards';

export interface IconDef {
  id: string;
  label: string;
  category:
    | 'hero'
    | 'heroic_actions'
    | 'free_actions'
    | 'modifiers'
    | 'dungeon'
    | 'movement'
    | 'enemy'
    | 'sets';
  src: string;
  description: string;
}

export const ICON_CATEGORIES: { id: IconDef['category']; label: string }[] = [
  { id: 'hero', label: 'Herói & Perícias' },
  { id: 'heroic_actions', label: 'Ações Heroicas' },
  { id: 'free_actions', label: 'Ações Livres' },
  { id: 'modifiers', label: 'Modificadores' },
  { id: 'movement', label: 'Alcance & Alvos' },
  { id: 'dungeon', label: 'Masmorra & Tocha' },
  { id: 'enemy', label: 'Inimigo & Armadilha' },
  { id: 'sets', label: 'Conjuntos Lendários' },
];

export const OFFICIAL_ICONS: IconDef[] = [
  // 1. Hero Icons
  { id: 'attr_health', label: 'Vida', category: 'hero', src: '/icons/attr_health.png', description: 'Vida (Health)' },
  { id: 'attr_focus', label: 'Foco', category: 'hero', src: '/icons/attr_focus.png', description: 'Foco (Focus)' },
  { id: 'attr_defense', label: 'Defesa', category: 'hero', src: '/icons/attr_defense.png', description: 'Defesa (Defense)' },
  { id: 'attr_speed', label: 'Velocidade', category: 'hero', src: '/icons/attr_speed.png', description: 'Velocidade (Speed)' },
  { id: 'skill_strength', label: 'Força', category: 'hero', src: '/icons/skill_strength.png', description: 'Teste de Força' },
  { id: 'skill_agility', label: 'Agilidade', category: 'hero', src: '/icons/skill_agility.png', description: 'Teste de Agilidade' },
  { id: 'skill_intellect', label: 'Intelecto', category: 'hero', src: '/icons/skill_intellect.png', description: 'Teste de Intelecto' },
  { id: 'skill_any', label: 'Qualquer Perícia', category: 'hero', src: '/icons/skill_any.png', description: 'Teste de Qualquer Perícia' },
  { id: 'die_strength', label: 'Dado Força', category: 'hero', src: '/icons/die_strength.png', description: 'Dado de Força' },
  { id: 'die_agility', label: 'Dado Agilidade', category: 'hero', src: '/icons/die_agility.png', description: 'Dado de Agilidade' },
  { id: 'die_intellect', label: 'Dado Intelecto', category: 'hero', src: '/icons/die_intellect.png', description: 'Dado de Intelecto' },
  { id: 'die_any', label: 'Dado Qualquer', category: 'hero', src: '/icons/die_any.png', description: 'Dado de Qualquer Perícia' },
  { id: 'equip_hand', label: 'Mão', category: 'hero', src: '/icons/equip_hand.png', description: 'Equipamento de Mão' },
  { id: 'equip_garb', label: 'Traje', category: 'hero', src: '/icons/equip_garb.png', description: 'Equipamento de Traje' },
  { id: 'equip_trinket', label: 'Amuleto', category: 'hero', src: '/icons/equip_trinket.png', description: 'Equipamento Amuleto' },
  { id: 'equip_spell', label: 'Magia', category: 'hero', src: '/icons/equip_spell.png', description: 'Ícone de Magia' },

  // 2. Heroic Actions
  { id: 'action_melee', label: 'Ataque Corpo a Corpo', category: 'heroic_actions', src: '/icons/action_melee.png', description: 'Melee Attack' },
  { id: 'action_missile', label: 'Ataque à Distância', category: 'heroic_actions', src: '/icons/action_missile.png', description: 'Missile Attack' },
  { id: 'action_cast_spell', label: 'Conjurar Magia', category: 'heroic_actions', src: '/icons/action_cast_spell.png', description: 'Cast a Spell' },
  { id: 'action_search', label: 'Procurar na Sala', category: 'heroic_actions', src: '/icons/action_search.png', description: 'Search a Room' },
  { id: 'action_disarm', label: 'Desarmar Armadilha', category: 'heroic_actions', src: '/icons/action_disarm.png', description: 'Disarm a Trap' },
  { id: 'action_rest', label: 'Descansar', category: 'heroic_actions', src: '/icons/action_rest.png', description: 'Rest' },
  { id: 'action_any', label: 'Qualquer Ação', category: 'heroic_actions', src: '/icons/action_any.png', description: 'Any Heroic Action' },
  { id: 'action_one_time', label: 'Ação Extra (1x)', category: 'heroic_actions', src: '/icons/action_one_time.png', description: 'Perform a One-Time Action' },

  // 3. Free Actions
  { id: 'free_action', label: 'Ação Livre', category: 'free_actions', src: '/icons/free_action.png', description: 'Free Action' },
  { id: 'free_enter_lair', label: 'Entrar no Covil', category: 'free_actions', src: '/icons/free_enter_lair.png', description: 'Enter Boss Lair' },

  // 4. Abilities & Modifiers
  { id: 'mod_gain_def_spd', label: '+Def / +Vel', category: 'modifiers', src: '/icons/mod_gain_def_spd.png', description: 'Ganhar Defesa/Velocidade' },
  { id: 'mod_lose_def_spd', label: '-Def / -Vel', category: 'modifiers', src: '/icons/mod_lose_def_spd.png', description: 'Perder Defesa/Velocidade' },
  { id: 'mod_gain_hp_focus', label: '+Vida / +Foco', category: 'modifiers', src: '/icons/mod_gain_hp_focus.png', description: 'Ganhar Vida/Foco' },
  { id: 'mod_hero_die_count', label: '+/- Dado Herói', category: 'modifiers', src: '/icons/mod_hero_die_count.png', description: 'Rolar +1 ou -1 Dado de Herói' },
  { id: 'mod_change_die_face', label: 'Alterar Face Dado', category: 'modifiers', src: '/icons/mod_change_die_face.png', description: 'Alterar face do dado em 1' },
  { id: 'mod_skill_check', label: '+/- Resultado', category: 'modifiers', src: '/icons/mod_skill_check.png', description: 'Modificador de Teste' },
  { id: 'mod_reroll_die', label: 'Rerrolar Dado', category: 'modifiers', src: '/icons/mod_reroll_die.png', description: 'Rerrolar 1 Dado de Herói' },
  { id: 'ability_portal', label: 'Portal', category: 'modifiers', src: '/icons/ability_portal.png', description: 'Teleporte para qualquer sala' },
  { id: 'ability_push_enemy', label: 'Empurrar Inimigo', category: 'modifiers', src: '/icons/ability_push_enemy.png', description: 'Mover inimigo alvo X salas' },
  { id: 'ability_stealth', label: 'Furtividade', category: 'modifiers', src: '/icons/ability_stealth.png', description: 'Mover com Furtividade' },
  { id: 'ability_enemy_killed', label: 'Inimigo Abatido', category: 'modifiers', src: '/icons/ability_enemy_killed.png', description: 'Recompensa ao matar Goblin/Minion' },

  // 5. Movement & Range
  { id: 'move_speed', label: 'Mover (Vel)', category: 'movement', src: '/icons/move_speed.png', description: 'Mover até sua Velocidade' },
  { id: 'range_spaces', label: 'Alcance X', category: 'movement', src: '/icons/range_spaces.png', description: 'Alcance em salas' },
  { id: 'range_same_room', label: 'Mesma Sala', category: 'movement', src: '/icons/range_same_room.png', description: 'Alvo na mesma sala' },
  { id: 'range_los', label: 'Linha de Visão', category: 'movement', src: '/icons/range_los.png', description: 'Linha reta (Line-of-Sight)' },
  { id: 'range_any_path', label: 'Qualquer Caminho', category: 'movement', src: '/icons/range_any_path.png', description: 'Conectado por qualquer caminho' },
  { id: 'target_hero', label: 'Herói Alvo', category: 'movement', src: '/icons/target_hero.png', description: 'Alvo: Herói' },
  { id: 'target_enemy', label: 'Inimigo Alvo', category: 'movement', src: '/icons/target_enemy.png', description: 'Alvo: Inimigo' },
  { id: 'target_all', label: 'Todos no Alcance', category: 'movement', src: '/icons/target_all.png', description: 'Todos Heróis/Inimigos no alcance' },

  // 6. Dungeon & Torch Mat
  { id: 'torch_up', label: 'Tocha Sobe', category: 'dungeon', src: '/icons/torch_up.png', description: 'Mover a Tocha para cima' },
  { id: 'torch_down', label: 'Tocha Desce', category: 'dungeon', src: '/icons/torch_down.png', description: 'Mover a Tocha para baixo' },
  { id: 'dungeon_reveal_room', label: 'Revelar Sala', category: 'dungeon', src: '/icons/dungeon_reveal_room.png', description: 'Revelar Carta de Masmorra' },
  { id: 'dungeon_goblin_entrance', label: 'Goblin na Entrada', category: 'dungeon', src: '/icons/dungeon_goblin_entrance.png', description: 'Adicionar Goblin na Entrada' },
  { id: 'dungeon_add_goblin', label: 'Adicionar Goblin', category: 'dungeon', src: '/icons/dungeon_add_goblin.png', description: 'Adicionar 1 Goblin na sala' },
  { id: 'dungeon_add_minion', label: 'Adicionar Minion', category: 'dungeon', src: '/icons/dungeon_add_minion.png', description: 'Adicionar 1 Minion na sala' },
  { id: 'dungeon_add_enemy', label: 'Adicionar Inimigo', category: 'dungeon', src: '/icons/dungeon_add_enemy.png', description: 'Adicionar Goblin ou Minion na sala' },
  { id: 'dungeon_trap', label: 'Armadilha (!)', category: 'dungeon', src: '/icons/dungeon_trap.png', description: 'Dispara teste de Armadilha' },
  { id: 'dungeon_discover_card', label: 'Descobrir Saque/Magia', category: 'dungeon', src: '/icons/dungeon_discover_card.png', description: 'Descobrir 1 Saque ou Magia' },
  { id: 'dungeon_pickup_card', label: 'Pegar Saque/Magia', category: 'dungeon', src: '/icons/dungeon_pickup_card.png', description: 'Pegar da fileira de descarte' },
  { id: 'dungeon_skull', label: 'Caveira (Derrota)', category: 'dungeon', src: '/icons/dungeon_skull.png', description: 'Fim de jogo / Derrota' },

  // 7. Enemy & Trap Effects
  { id: 'enemy_action', label: 'Ação de Inimigo', category: 'enemy', src: '/icons/enemy_action.png', description: 'Ativa Ação de Inimigo' },
  { id: 'enemy_die', label: 'Dado de Inimigo', category: 'enemy', src: '/icons/enemy_die.png', description: 'Dado de Inimigo' },
  { id: 'enemy_shield_match', label: 'Igualar Defesa', category: 'enemy', src: '/icons/enemy_shield_match.png', description: 'Iguala Defesa total do Herói' },
  { id: 'enemy_torch_die', label: 'Face Tocha', category: 'enemy', src: '/icons/enemy_torch_die.png', description: 'Face Tocha do Dado de Inimigo' },
  { id: 'enemy_counter_mod', label: '+Contra-Ataque', category: 'enemy', src: '/icons/enemy_counter_mod.png', description: 'Soma ao Dado de Inimigo' },
  { id: 'enemy_discard_card', label: 'Descartar Carta', category: 'enemy', src: '/icons/enemy_discard_card.png', description: 'Descartar Saque ou Magia' },
  { id: 'enemy_lose_hp_focus', label: '-Vida / -Foco', category: 'enemy', src: '/icons/enemy_lose_hp_focus.png', description: 'Perder Vida ou Foco' },
  { id: 'enemy_heal', label: 'Inimigo Cura', category: 'enemy', src: '/icons/enemy_heal.png', description: 'Inimigo recupera Vida' },
  { id: 'enemy_boss_lair', label: 'Chefe volta ao Covil', category: 'enemy', src: '/icons/enemy_boss_lair.png', description: 'Chefe move para o Covil' },

  // 8. Legendary Sets
  { id: 'set_bear', label: 'Urso', category: 'sets', src: '/icons/set_bear.png', description: 'Conjunto do Urso' },
  { id: 'set_lion', label: 'Leão', category: 'sets', src: '/icons/set_lion.png', description: 'Conjunto do Leão' },
  { id: 'set_panther', label: 'Pantera', category: 'sets', src: '/icons/set_panther.png', description: 'Conjunto da Pantera' },
  { id: 'set_phoenix', label: 'Fênix', category: 'sets', src: '/icons/set_phoenix.png', description: 'Conjunto da Fênix' },
];

export const ICON_MAP: Record<string, IconDef> = Object.fromEntries(
  OFFICIAL_ICONS.map((icon) => [icon.id, icon])
);

export interface QuickTokenPreset {
  label: string;
  tokens: Omit<EffectToken, 'id'>[];
}

export const QUICK_PRESETS: QuickTokenPreset[] = [
  {
    label: '-1 Vida',
    tokens: [
      { kind: 'text', value: '-1', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
    ],
  },
  {
    label: '-2 Vida',
    tokens: [
      { kind: 'text', value: '-2', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
    ],
  },
  {
    label: '-3 Vida',
    tokens: [
      { kind: 'text', value: '-3', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
    ],
  },
  {
    label: '-4 Vida',
    tokens: [
      { kind: 'text', value: '-4', style: 'white' },
      { kind: 'glyph', value: 'hollow_heart' },
    ],
  },
  {
    label: '+1 Vida',
    tokens: [
      { kind: 'text', value: '+1', style: 'red' },
      { kind: 'glyph', value: 'solid_heart' },
    ],
  },
  {
    label: '+2 Vida',
    tokens: [
      { kind: 'text', value: '+2', style: 'red' },
      { kind: 'glyph', value: 'solid_heart' },
    ],
  },
  {
    label: '-1 Foco',
    tokens: [
      { kind: 'text', value: '-1', style: 'white' },
      { kind: 'glyph', value: 'hollow_bolt' },
    ],
  },
  {
    label: '-2 Foco',
    tokens: [
      { kind: 'text', value: '-2', style: 'white' },
      { kind: 'glyph', value: 'hollow_bolt' },
    ],
  },
  {
    label: '-3 Foco',
    tokens: [
      { kind: 'text', value: '-3', style: 'white' },
      { kind: 'glyph', value: 'hollow_bolt' },
    ],
  },
  {
    label: '+1 Foco',
    tokens: [
      { kind: 'text', value: '+1', style: 'gold' },
      { kind: 'glyph', value: 'solid_bolt' },
    ],
  },
  {
    label: '+2 Foco',
    tokens: [
      { kind: 'text', value: '+2', style: 'gold' },
      { kind: 'glyph', value: 'solid_bolt' },
    ],
  },
  {
    label: '+1 Mod (Herói)',
    tokens: [{ kind: 'text', value: '+1', style: 'grey-box' }],
  },
  {
    label: '+2 Mod (Herói)',
    tokens: [{ kind: 'text', value: '+2', style: 'grey-box' }],
  },
  {
    label: '+3 Mod (Herói)',
    tokens: [{ kind: 'text', value: '+3', style: 'grey-box' }],
  },
  {
    label: '+1 Mod (Inimigo)',
    tokens: [{ kind: 'text', value: '+1', style: 'orange-box' }],
  },
  {
    label: '+2 Mod (Inimigo)',
    tokens: [{ kind: 'text', value: '+2', style: 'orange-box' }],
  },
  {
    label: '+3 Mod (Inimigo)',
    tokens: [{ kind: 'text', value: '+3', style: 'orange-box' }],
  },
  {
    label: '+1 Def',
    tokens: [
      { kind: 'text', value: '+1', style: 'black' },
      { kind: 'icon', value: 'attr_defense' },
    ],
  },
  {
    label: '+1 Vel',
    tokens: [
      { kind: 'text', value: '+1', style: 'black' },
      { kind: 'icon', value: 'attr_speed' },
    ],
  },
  {
    label: '-1 Vel',
    tokens: [
      { kind: 'text', value: '-1', style: 'red' },
      { kind: 'icon', value: 'attr_speed' },
    ],
  },
  {
    label: '+Saque/Magia',
    tokens: [
      { kind: 'glyph', value: 'loot_or_spell' },
    ],
  },
  {
    label: 'Tocha -1',
    tokens: [
      { kind: 'icon', value: 'torch_down' },
      { kind: 'text', value: '1', style: 'red' },
    ],
  },
  {
    label: 'Tocha +1',
    tokens: [
      { kind: 'icon', value: 'torch_up' },
      { kind: 'text', value: '1', style: 'green' },
    ],
  },
  {
    label: '+Goblin na Sala',
    tokens: [{ kind: 'icon', value: 'dungeon_add_goblin' }],
  },
  {
    label: '+Minion na Sala',
    tokens: [{ kind: 'icon', value: 'dungeon_add_minion' }],
  },
  {
    label: 'Goblin Head',
    tokens: [{ kind: 'glyph', value: 'goblin_head' }],
  },
  {
    label: 'Separador /',
    tokens: [{ kind: 'text', value: '/', style: 'black' }],
  },
  {
    label: 'Sinal +',
    tokens: [{ kind: 'text', value: '+', style: 'black' }],
  },
];

let uidCounter = 1;
export function makeToken(
  kind: EffectToken['kind'],
  value: string,
  style?: TokenStyle
): EffectToken {
  return { id: `tok_${Date.now()}_${uidCounter++}`, kind, value, style };
}
