import React from 'react';
import { ArtConfig, GoblinCardData } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  CardGlyph,
  DungeonEmblem,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: GoblinCardData;
  art: ArtConfig;
}

export const GoblinCard: React.FC<Props> = ({ data, art }) => {
  return (
    <div
      className="relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{
        width: 600,
        height: 600,
        backgroundColor: art.bgColor || '#151c2e',
      }}
    >
      {/* 1. Background Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 60% 38%, #2b3556 0%, #151b30 58%, #0a0d18 100%)',
          zIndex: 0,
        }}
      />

      {/* 2. Uploaded Goblin Artwork (behind all overlays) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pl-24 pb-16 opacity-20">
            <div className="text-center text-lime-200/70">
              <div className="text-7xl mb-2">👺</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DO GOBLIN</div>
            </div>
          </div>
        }
      />

      {/* Left readability vignette */}
      <div
        className="absolute inset-y-0 left-0 w-[280px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,10,18,0.78) 0%, rgba(8,10,18,0.4) 70%, rgba(8,10,18,0) 100%)',
          zIndex: 4,
        }}
      />

      {/* 3. Top-Left Identity, Speed, Defense, Counter-Attack & Kill Reward */}
      <div
        className="absolute top-[18px] left-[22px] w-[320px] flex flex-col"
        style={{ zIndex: 12 }}
      >
        <div className="flex items-start gap-2">
          <div className="mt-1">
            <DungeonEmblem size={40} />
          </div>
          <div className="ted-title text-[46px] leading-[0.95] break-words">
            {data.name || 'GOBLIN'}
          </div>
        </div>

        {/* Speed & Defense */}
        <div className="flex flex-col gap-2.5 mt-6">
          <div className="flex items-center gap-3">
            <img
              src={ICON_MAP['attr_speed'].src}
              alt="Speed"
              className="w-[56px] h-[56px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[52px]">{data.speed}</span>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={ICON_MAP['attr_defense'].src}
              alt="Defense"
              className="w-[56px] h-[56px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[52px]">{data.defense}</span>
          </div>
        </div>

        {/* Goblin Counter-Attack Box (wood-framed) */}
        <div className="ted-wood-frame flex items-stretch h-[54px] mt-5 overflow-hidden w-[290px]">
          <div
            className="ted-grey-box flex-1 flex items-center justify-center pl-2 pr-5"
            style={{
              clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
              zIndex: 2,
            }}
          >
            <TokenStrip tokens={data.counterTokens} iconSize={30} textSize={26} gap={4} />
          </div>
          <div
            className="ted-dark-box flex items-center justify-center gap-1.5 pl-4 pr-2.5"
            style={{ marginLeft: -14 }}
          >
            <CardGlyph glyph="white_sword" size={26} />
            <CardGlyph glyph="white_bow" size={26} />
            <CardGlyph glyph="white_hand" size={26} />
          </div>
        </div>

        {/* Kill Reward Bar: [Hero Helmet] : [Red Chevron Slashed Goblin] > [Reward] */}
        <div className="flex items-center gap-2 mt-3.5">
          <CardGlyph glyph="hero_helmet" size={44} />
          <span className="ted-num-white text-[34px] leading-none">:</span>
          <div className="ted-bevel-frame flex items-stretch h-[52px] overflow-hidden">
            <div
              className="ted-red-box flex items-center justify-center pl-3 pr-6"
              style={{
                clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
                zIndex: 2,
              }}
            >
              <CardGlyph glyph="goblin_slashed" size={38} />
            </div>
            <div
              className="ted-grey-box flex items-center justify-center pl-5 pr-3.5"
              style={{ marginLeft: -14 }}
            >
              <TokenStrip tokens={data.killReward} iconSize={32} textSize={26} gap={4} />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Enemy Action Strip with signature Goblin GREEN top accent bar */}
      <div
        className="absolute bottom-0 inset-x-0 h-[118px] flex items-stretch border-t-[6px] border-[#2e8535]"
        style={{ zIndex: 13 }}
      >
        {/* Left Stone Corner Block with Enemy Action Diamond */}
        <div
          className="w-[132px] flex items-center justify-center relative shrink-0 border-r-[3px] border-[#1d1c1a] rounded-tr-[14px] -mt-[14px]"
          style={{
            background: 'linear-gradient(145deg, #98938b 0%, #6f6a63 55%, #4a4742 100%)',
            boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.4), 3px 0 6px rgba(0,0,0,0.7)',
            zIndex: 4,
          }}
        >
          <img
            src={ICON_MAP['enemy_action'].src}
            alt="Enemy Action"
            className="w-[84px] h-[84px] object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Light Grey Chevron: Movement / Target */}
        <div
          className="ted-grey-box flex-1 flex items-center justify-center pl-3 pr-9"
          style={{
            clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 50%, calc(100% - 24px) 100%, 0 100%)',
            zIndex: 2,
          }}
        >
          <TokenStrip
            tokens={data.enemyActionTrigger}
            iconSize={42}
            textSize={38}
            gap={5}
            className="flex-nowrap"
          />
        </div>

        {/* Crimson Red Box: Damage / Effect */}
        <div
          className="ted-red-box w-[225px] flex items-center justify-center pl-8 pr-4"
          style={{ marginLeft: -24 }}
        >
          <TokenStrip tokens={data.enemyActionEffect} iconSize={48} textSize={48} gap={6} />
        </div>
      </div>
    </div>
  );
};
