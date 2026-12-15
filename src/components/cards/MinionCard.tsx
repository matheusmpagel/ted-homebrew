import React from 'react';
import { ArtConfig, MinionCardData } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  CardGlyph,
  DungeonEmblem,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: MinionCardData;
  art: ArtConfig;
}

export const MinionCard: React.FC<Props> = ({ data, art }) => {
  const hpSteps = Array.from({ length: data.health }, (_, i) => data.health - i);

  return (
    <div
      className="relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{
        width: 600,
        height: 600,
        backgroundColor: art.bgColor || '#131d19',
      }}
    >
      {/* 1. Background Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 48% 36%, #244032 0%, #101e1a 60%, #090e0c 100%)',
          zIndex: 0,
        }}
      />

      {/* 2. Uploaded Minion Artwork (behind all icons/tracks/text) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pr-16 pb-16 opacity-20">
            <div className="text-center text-emerald-100/70">
              <div className="text-7xl mb-2">👹</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DO MINION</div>
            </div>
          </div>
        }
      />

      {/* Left readability vignette */}
      <div
        className="absolute inset-y-0 left-0 w-[250px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,10,12,0.78) 0%, rgba(6,10,12,0.38) 70%, rgba(6,10,12,0) 100%)',
          zIndex: 4,
        }}
      />

      {/* 3. Right Edge: Vertical Carved Stone Health Track (MaxHP down to 1) */}
      <div
        className="absolute top-0 right-0 bottom-0 w-[92px] flex flex-col justify-between bg-[#1c130a] border-l-[3px] border-[#1f140a]"
        style={{ zIndex: 14 }}
      >
        {hpSteps.map((num, idx) => {
          const isMax = idx === 0;
          return (
            <div
              key={num}
              className="ted-stone-tab flex-1 flex items-center justify-center border-b-[3px] border-[#261a0c] last:border-b-0 rounded-l-[8px] relative"
            >
              {isMax ? (
                <div className="relative flex items-center justify-center">
                  <svg
                    width={data.health >= 9 ? 54 : 68}
                    height={data.health >= 9 ? 48 : 62}
                    viewBox="0 0 72 66"
                  >
                    <path
                      d="M36 62 L10 34 C2 25 4 10 16 6 C24 3 32 9 36 16 C40 9 48 3 56 6 C68 10 70 25 62 34 Z"
                      fill="#191614"
                      stroke="#3b2f21"
                      strokeWidth="3"
                    />
                  </svg>
                  <span
                    className={`ted-num-white absolute ${
                      data.health >= 9 ? 'text-[26px]' : 'text-[34px]'
                    }`}
                  >
                    {num}
                  </span>
                </div>
              ) : (
                <span
                  className={`ted-num text-[#110e0b] drop-shadow-[0_1px_0_rgba(255,255,255,0.45)] ${
                    data.health >= 9 ? 'text-[30px]' : 'text-[38px]'
                  }`}
                >
                  {num}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* 4. Top-Left Identity, Speed, Defense & Counter-Attacks */}
      <div
        className="absolute top-[18px] left-[20px] w-[240px] flex flex-col"
        style={{ zIndex: 12 }}
      >
        <div className="flex items-start gap-2">
          <div className="mt-1">
            <DungeonEmblem size={40} />
          </div>
          <div className="ted-title text-[46px] leading-[0.95] break-words">
            {data.name || 'MINION'}
          </div>
        </div>

        {/* Speed & Defense */}
        <div className="flex flex-col gap-2.5 mt-7">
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

        {/* Counter-Attack 1: Melee */}
        <div className="ted-wood-frame flex items-stretch min-h-[64px] mt-5 overflow-hidden w-[212px]">
          <div
            className="ted-grey-box flex-1 flex items-center justify-center pl-2.5 pr-6 py-1.5"
            style={{
              clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
              zIndex: 2,
            }}
          >
            <TokenStrip tokens={data.meleeCounter} iconSize={26} textSize={24} gap={4} />
          </div>
          <div
            className="ted-dark-box w-[68px] flex items-center justify-center pl-3"
            style={{ marginLeft: -14 }}
          >
            <CardGlyph glyph="white_sword" size={34} />
          </div>
        </div>

        {/* Counter-Attack 2: Missile & Spell */}
        <div className="ted-wood-frame flex items-stretch h-[54px] mt-2.5 overflow-hidden w-[212px]">
          <div
            className="ted-grey-box flex-1 flex items-center justify-center pl-2 pr-5"
            style={{
              clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
              zIndex: 2,
            }}
          >
            <TokenStrip tokens={data.rangedCounter} iconSize={28} textSize={26} gap={4} />
          </div>
          <div
            className="ted-dark-box w-[76px] flex items-center justify-center gap-1 pl-3 pr-1"
            style={{ marginLeft: -14 }}
          >
            <CardGlyph glyph="white_bow" size={26} />
            <CardGlyph glyph="white_hand" size={26} />
          </div>
        </div>
      </div>

      {/* 5. Bottom Enemy Action Strip (stops flush against right Health Track) */}
      <div
        className="absolute bottom-0 left-0 right-[92px] h-[116px] flex items-stretch border-t-[4px] border-[#5c361d]"
        style={{ zIndex: 13 }}
      >
        {/* Left Stone Corner Block with Enemy Action Diamond */}
        <div
          className="w-[122px] flex items-center justify-center relative shrink-0 border-r-[3px] border-[#1d1c1a] rounded-tr-[14px] -mt-[12px]"
          style={{
            background: 'linear-gradient(145deg, #98938b 0%, #6f6a63 55%, #4a4742 100%)',
            boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.4), 3px 0 6px rgba(0,0,0,0.7)',
            zIndex: 4,
          }}
        >
          <img
            src={ICON_MAP['enemy_action'].src}
            alt="Enemy Action"
            className="w-[82px] h-[82px] object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Light Grey Chevron: Trigger / Movement */}
        <div
          className="ted-grey-box flex-1 flex items-center justify-center pl-3 pr-8"
          style={{
            clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%)',
            zIndex: 2,
          }}
        >
          <TokenStrip tokens={data.enemyActionTrigger} iconSize={48} textSize={40} gap={6} />
        </div>

        {/* Crimson Red Box: Damage / Effect */}
        <div
          className="ted-red-box w-[196px] flex items-center justify-center pl-7 pr-3"
          style={{ marginLeft: -22 }}
        >
          <TokenStrip tokens={data.enemyActionEffect} iconSize={46} textSize={46} gap={6} />
        </div>
      </div>
    </div>
  );
};
