import React from 'react';
import { ArtConfig, BossCardData, BossHeroSpace } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  CardGlyph,
  DungeonEmblem,
  SplitChevronBar,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: BossCardData;
  art: ArtConfig;
}

const SpaceEffectTag: React.FC<{ space: BossHeroSpace; side?: 'left' | 'right' }> = ({
  space,
  side,
}) => {
  const bgClass =
    space.tone === 'danger' ? 'ted-red-box' : 'ted-grey-box';
  const rotateCls =
    side === 'left'
      ? '-rotate-90'
      : side === 'right'
      ? 'rotate-90'
      : '';
  return (
    <div
      className={`ted-bevel-frame ${bgClass} inline-flex items-center justify-center px-2.5 py-1 min-w-[84px] h-[38px] ${rotateCls}`}
    >
      <TokenStrip
        tokens={space.tokens}
        iconSize={22}
        textSize={20}
        gap={3}
        className="flex-nowrap"
      />
    </div>
  );
};

export const BossMatCard: React.FC<Props> = ({ data, art }) => {
  const hpNumbers = Array.from({ length: data.health + 1 }, (_, i) => i);
  const leftSpace = data.heroSpaces[0];
  const bottomSpaces = data.heroSpaces.slice(1, 5);
  const rightSpace = data.heroSpaces[5];

  return (
    <div
      className="relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{
        width: 1000,
        height: 715,
        backgroundColor: art.bgColor || '#091821',
      }}
    >
      {/* 1. Dark Boss Lair Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 58% 42%, #193b40 0%, #0b1c26 60%, #050d14 100%)',
          zIndex: 0,
        }}
      />

      {/* 2. Uploaded Boss Artwork Layer (behind all overlays) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pb-14 pl-24 opacity-20">
            <div className="text-center text-amber-200/70">
              <div className="text-7xl mb-2">🐉</div>
              <div className="ted-title text-3xl tracking-widest">ARTE DO CHEFE</div>
            </div>
          </div>
        }
      />

      {/* Subtle left vignette for crisp stats readability */}
      <div
        className="absolute inset-y-0 left-0 w-[260px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,14,20,0.85) 0%, rgba(6,14,20,0.5) 70%, rgba(6,14,20,0) 100%)',
          zIndex: 4,
        }}
      />

      {/* 3. Top Row: Carved Stone Boss Health Track (0 .. MaxHP) */}
      <div
        className="absolute top-0 right-[10px] left-[200px] flex items-start justify-end gap-[3px]"
        style={{ zIndex: 12 }}
      >
        {hpNumbers.map((num) => {
          const isZero = num === 0;
          const isMax = num === data.health;
          const isAltar = data.altarSpaces.includes(num);
          const tall = isZero || isAltar;
          return (
            <div
              key={num}
              className={`relative flex flex-col items-center pt-2.5 rounded-b-[12px] border-x-[2.5px] border-b-[3px] border-[#261a0c] ${
                isAltar ? 'ted-stone-tab-dark' : 'ted-stone-tab'
              }`}
              style={{
                width: isMax
                  ? 104
                  : Math.min(78, Math.max(60, Math.floor(656 / Math.max(1, hpNumbers.length - 1)))),
                height: tall ? 132 : isMax ? 102 : 92,
              }}
            >
              {isMax ? (
                <div className="relative flex items-center justify-center mt-1">
                  <svg width="72" height="66" viewBox="0 0 72 66">
                    <path
                      d="M36 62 L10 34 C2 25 4 10 16 6 C24 3 32 9 36 16 C40 9 48 3 56 6 C68 10 70 25 62 34 Z"
                      fill="#191614"
                      stroke="#3b2f21"
                      strokeWidth="3"
                    />
                  </svg>
                  <span className="ted-num-white text-[36px] absolute">{num}</span>
                </div>
              ) : (
                <span className="ted-num text-[38px] text-[#14110e] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
                  {num}
                </span>
              )}

              {/* Zero Space Skull/Heart emblem */}
              {isZero && (
                <div className="mt-2">
                  <svg width="42" height="40" viewBox="0 0 42 40">
                    <path
                      d="M21 37 L5 20 C1 15 3 6 10 4 C15 2 19 6 21 10 C23 6 27 2 32 4 C39 6 41 15 37 20 Z"
                      fill="#5c211c"
                      stroke="#29120e"
                      strokeWidth="2.5"
                    />
                    <path d="M13 18 L29 18 M21 12 L21 26" stroke="#c99c72" strokeWidth="2.5" />
                  </svg>
                </div>
              )}

              {/* Altar Runic Seal */}
              {isAltar && !isZero && !isMax && (
                <div className="mt-2">
                  <CardGlyph glyph="altar_seal" size={50} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 4. Top-Left Boss Name, Speed, Defense & 3 Counter-Attack Rows */}
      <div
        className="absolute top-[16px] left-[16px] w-[184px] flex flex-col"
        style={{ zIndex: 13 }}
      >
        <div className="flex items-start gap-1.5">
          <div className="mt-1">
            <DungeonEmblem size={30} />
          </div>
          <div className="ted-title text-[30px] leading-[0.95] break-words">
            {data.name || 'THE BOSS'}
          </div>
        </div>

        {/* Speed & Defense */}
        <div className="flex flex-col gap-2 mt-3 pl-1">
          <div className="flex items-center gap-2.5">
            <img
              src={ICON_MAP['attr_speed'].src}
              alt="Speed"
              className="w-[46px] h-[46px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[44px]">{data.speed}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <img
              src={ICON_MAP['attr_defense'].src}
              alt="Defense"
              className="w-[46px] h-[46px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[44px]">{data.defense}</span>
          </div>
        </div>

        {/* 3 Counter-Attack Bars (Melee, Missile, Spell) */}
        <div className="flex flex-col gap-2 mt-4">
          {(
            [
              ['white_sword', data.meleeCounter],
              ['white_bow', data.missileCounter],
              ['white_hand', data.spellCounter],
            ] as const
          ).map(([glyph, tokens]) => (
            <div
              key={glyph}
              className="ted-wood-frame flex items-stretch h-[44px] overflow-hidden"
            >
              <div
                className="ted-grey-box flex-1 flex items-center justify-center pl-2 pr-4"
                style={{
                  clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)',
                  zIndex: 2,
                }}
              >
                <TokenStrip tokens={tokens} iconSize={24} textSize={22} gap={3} />
              </div>
              <div
                className="ted-dark-box w-[56px] flex items-center justify-center pl-2"
                style={{ marginLeft: -12 }}
              >
                <CardGlyph glyph={glyph} size={26} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Center-Lower 2 Carved Stone Plaques: Enemy Action + Torch Die Effect */}
      <div
        className="absolute left-[138px] right-[138px] bottom-[122px] grid grid-cols-2 gap-3"
        style={{ zIndex: 13 }}
      >
        {/* Left Plaque: Enemy Action */}
        <div className="ted-stone-tab-dark relative rounded-[12px] border-[3px] border-[#261a0c] px-3 py-2.5 flex items-center gap-2.5">
          <img
            src={ICON_MAP['enemy_action'].src}
            alt="Enemy Action"
            className="w-[54px] h-[54px] object-contain shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
          />
          <div className="flex-1 flex flex-col items-center min-w-0">
            <div className="ted-title text-[22px] leading-none mb-2 truncate max-w-full">
              {data.enemyActionName || 'Enemy Action'}
            </div>
            <SplitChevronBar
              leftTokens={data.enemyActionLeft}
              rightTokens={data.enemyActionRight}
              leftTone="grey"
              rightTone="red"
              height={46}
              iconSize={26}
              textSize={24}
              className="w-full"
            />
          </div>
        </div>

        {/* Right Plaque: Torch Die Effect */}
        <div className="ted-stone-tab-dark relative rounded-[12px] border-[3px] border-[#261a0c] px-3 py-2.5 flex items-center gap-2.5">
          <img
            src={ICON_MAP['enemy_torch_die'].src}
            alt="Torch Die"
            className="w-[54px] h-[54px] object-contain shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
          />
          <div className="flex-1 flex flex-col items-center min-w-0">
            <div className="ted-title text-[22px] leading-none mb-2 truncate max-w-full">
              {data.torchEffectName || 'Torch Effect'}
            </div>
            <SplitChevronBar
              leftTokens={data.torchEffectLeft}
              rightTokens={data.torchEffectRight}
              leftTone="grey"
              rightTone="red"
              height={46}
              iconSize={26}
              textSize={24}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* 6. Perimeter Hero Spaces (6 Connected Dungeon Lair Platforms) */}
      {/* Left Vertical Hero Space */}
      {leftSpace && (
        <div
          className="absolute left-0 bottom-[135px] flex items-center"
          style={{ zIndex: 14 }}
        >
          <div className="ted-stone-tab w-[94px] h-[168px] rounded-r-[12px] border-y-[3px] border-r-[3px] border-[#261a0c] flex flex-col items-center justify-between py-3 relative">
            <div className="w-0 h-0 border-l-[9px] border-r-[9px] border-b-[11px] border-l-transparent border-r-transparent border-b-[#5e4729]/60 opacity-40" />
            <div className="transform -rotate-90">
              <CardGlyph glyph="hero_helmet" size={40} />
            </div>
            <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[13px] border-l-transparent border-r-transparent border-t-[#3d2d18]" />
          </div>
          <div className="-ml-6 z-20">
            <SpaceEffectTag space={leftSpace} side="left" />
          </div>
        </div>
      )}

      {/* Right Vertical Hero Space */}
      {rightSpace && (
        <div
          className="absolute right-0 bottom-[135px] flex items-center"
          style={{ zIndex: 14 }}
        >
          <div className="-mr-6 z-20">
            <SpaceEffectTag space={rightSpace} side="right" />
          </div>
          <div className="ted-stone-tab w-[94px] h-[168px] rounded-l-[12px] border-y-[3px] border-l-[3px] border-[#261a0c] flex flex-col items-center justify-between py-3 relative">
            <div className="w-0 h-0 border-l-[9px] border-r-[9px] border-b-[11px] border-l-transparent border-r-transparent border-b-[#5e4729]/60 opacity-40" />
            <div className="transform rotate-90">
              <CardGlyph glyph="hero_helmet" size={40} />
            </div>
            <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[13px] border-l-transparent border-r-transparent border-t-[#3d2d18]" />
          </div>
        </div>
      )}

      {/* Bottom 4 Horizontal Hero Spaces */}
      <div
        className="absolute bottom-0 left-[44px] right-[44px] grid grid-cols-4 gap-8"
        style={{ zIndex: 14 }}
      >
        {bottomSpaces.map((sp) => (
          <div key={sp.id} className="relative flex flex-col items-center">
            {/* Effect tag perched atop platform */}
            <div className="-mb-2.5 z-20">
              <SpaceEffectTag space={sp} />
            </div>
            {/* Stone platform */}
            <div className="ted-stone-tab w-full h-[88px] rounded-t-[12px] border-x-[3px] border-t-[3px] border-[#261a0c] flex items-center justify-between px-3 pt-2 relative overflow-hidden">
              {sp.isEntrance && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 65%, rgba(255,244,180,0.45), transparent 68%)',
                  }}
                />
              )}
              <div className="w-0 h-0 border-t-[9px] border-b-[9px] border-r-[12px] border-t-transparent border-b-transparent border-r-[#3d2d18] z-10" />
              <div className="flex items-center gap-2 z-10">
                {sp.isEntrance && (
                  <svg width="16" height="38" viewBox="0 0 16 38">
                    <polygon points="8,2 15,15 11,15 11,36 5,36 5,15 1,15" fill="#111111" />
                  </svg>
                )}
                <CardGlyph glyph="hero_helmet" size={40} />
                {sp.isEntrance && (
                  <svg width="16" height="38" viewBox="0 0 16 38">
                    <polygon points="8,2 15,15 11,15 11,36 5,36 5,15 1,15" fill="#111111" />
                  </svg>
                )}
              </div>
              <div className="w-0 h-0 border-t-[9px] border-b-[9px] border-l-[12px] border-t-transparent border-b-transparent border-l-[#3d2d18] z-10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
