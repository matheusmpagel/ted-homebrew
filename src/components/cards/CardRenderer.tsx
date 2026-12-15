import React from 'react';
import { CardState, CardType } from '../../types/cards';
import { HeroMatCard } from './HeroMatCard';
import { BossMatCard } from './BossMatCard';
import { MinionCard } from './MinionCard';
import { GoblinCard } from './GoblinCard';
import { LootCard } from './LootCard';
import { SpellCard } from './SpellCard';
import { PotionCard } from './PotionCard';
import { RoomCard } from './RoomCard';

export const CARD_DIMENSIONS: Record<CardType, { width: number; height: number; label: string }> = {
  hero: { width: 1000, height: 690, label: 'Hero Mat (Tabuleiro de Herói)' },
  boss: { width: 1000, height: 715, label: 'Boss Mat (Tabuleiro de Chefe)' },
  minion: { width: 600, height: 600, label: 'Minion (Lacaio)' },
  goblin: { width: 600, height: 600, label: 'Goblin' },
  loot: { width: 600, height: 600, label: 'Loot (Saque / Lendário)' },
  spell: { width: 600, height: 600, label: 'Spell (Magia)' },
  potion: { width: 600, height: 600, label: 'Potion (Poção / Perigo)' },
  room: { width: 600, height: 600, label: 'Dungeon Room (Sala)' },
};

export const CardRenderer: React.FC<{ state: CardState }> = ({ state }) => {
  switch (state.type) {
    case 'hero':
      return <HeroMatCard data={state.hero} art={state.art} />;
    case 'boss':
      return <BossMatCard data={state.boss} art={state.art} />;
    case 'minion':
      return <MinionCard data={state.minion} art={state.art} />;
    case 'goblin':
      return <GoblinCard data={state.goblin} art={state.art} />;
    case 'loot':
      return <LootCard data={state.loot} art={state.art} />;
    case 'spell':
      return <SpellCard data={state.spell} art={state.art} />;
    case 'potion':
      return <PotionCard data={state.potion} art={state.art} />;
    case 'room':
      return <RoomCard data={state.room} art={state.art} />;
  }
};
