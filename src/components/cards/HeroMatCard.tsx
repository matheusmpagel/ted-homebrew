import React from 'react';
import { ArtConfig, HeroCardData } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  CardGlyph,
  DungeonEmblem,
  SplitChevronBar,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: HeroCardData;
  art: ArtConfig;
}

/**
 * Generates an arch segment polygon path along a semicircular stone ring.
 * Center (cx, cy), inner radius rIn, outer radius rOut, angles in degrees (0 = right, 180 = left, 270 = top).
 */
function archSegmentPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  degStart: number,
  degEnd: number
): string {
  const rad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + rOut * Math.cos(rad(degStart));
  const y1 = cy + rOut * Math.sin(rad(degStart));
  const x2 = cx + rOut * Math.cos(rad(degEnd));
  const y2 = cy + rOut * Math.sin(rad(degEnd));
  const x3 = cx + rIn * Math.cos(rad(degEnd));
  const y3 = cy + rIn * Math.sin(rad(degEnd));
  const x4 = cx + rIn * Math.cos(rad(degStart));
  const y4 = cy + rIn * Math.sin(rad(degStart));
  const large = Math.abs(degEnd - degStart) > 180 ? 1 : 0;
  const sweepOut = degEnd > degStart ? 1 : 0;
  const sweepIn = sweepOut ? 0 : 1;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 ${large} ${sweepOut} ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 ${large} ${sweepIn} ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

export const HeroMatCard: React.FC<Props> = ({ data, art }) => {
  const cx = 578;
  const cy = 374;
  const rIn = 232;
  const rOut = 328;

  // Build 18 total arch stone slots going clockwise from bottom-left (138 deg) up over top (270 deg) to bottom-right (402 deg = 42 deg)
  // Left side (Health): indices 0..health (0 = "0", 1..health = 1..MaxHP)
  // Right side (Focus): going counterclockwise from bottom-right (42 deg) up toward top: 0 = "0", 1..focus = 1..MaxFocus
  const totalSlots = Math.max(16, data.health + data.focus + 3);
  const startDeg = 136;
  const totalSpan = 268; // 136 -> 404 (44 deg)
  const stepDeg = totalSpan / totalSlots;

  const segments = Array.from({ length: totalSlots }, (_, idx) => {
    const a1 = startDeg + idx * stepDeg + 0.9;
    const a2 = startDeg + (idx + 1) * stepDeg - 0.9;
    const mid = (a1 + a2) / 2;
    const rMid = (rIn + rOut) / 2;
    const tx = cx + rMid * Math.cos((mid * Math.PI) / 180);
    const ty = cy + rMid * Math.sin((mid * Math.PI) / 180);

    const revIdx = totalSlots - 1 - idx;
    let kind: 'hp-zero' | 'hp' | 'hp-max' | 'focus-zero' | 'focus' | 'focus-max' | 'stone' = 'stone';
    let num: string | null = null;

    if (idx === 0) {
      kind = 'hp-zero';
      num = '0';
    } else if (idx <= data.health) {
      kind = idx === data.health ? 'hp-max' : 'hp';
      num = String(idx);
    } else if (revIdx === 0) {
      kind = 'focus-zero';
      num = '0';
    } else if (revIdx <= data.focus) {
      kind = revIdx === data.focus ? 'focus-max' : 'focus';
      num = String(revIdx);
    }

    return { idx, a1, a2, tx, ty, kind, num };
  });

  const slot1ActionDef = ICON_MAP[data.slot1ActionIcon] ?? ICON_MAP['action_melee'];
  const slot2ActionDef = ICON_MAP[data.slot2ActionIcon] ?? ICON_MAP['free_action'];

  return (
    <div
      className="relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{
        width: 1000,
        height: 690,
        backgroundColor: art.bgColor || '#0d1f2d',
      }}
    >
      {/* 1. Background Dungeon Stone Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 58% 45%, #193e52 0%, #0d2231 55%, #07131c 100%)',
          zIndex: 0,
        }}
      />

      {/* 2. Uploaded Hero Artwork Layer (sits behind ALL tracks, frames, icons, and text) */}
      <CardArtworkLayer
        art={art}
        className="bottom-[104px] right-[96px]"
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pl-40 pb-10 opacity-20">
            <div className="text-center text-sky-200/70">
              <div className="text-6xl mb-2">⚔️</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DO HERÓI</div>
            </div>
          </div>
        }
      />

      {/* Subtle left dark vignette so stats always stay razor-sharp over full-bleed art */}
      <div
        className="absolute inset-y-0 left-0 w-[340px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,16,24,0.86) 0%, rgba(6,16,24,0.58) 62%, rgba(6,16,24,0) 100%)',
          zIndex: 4,
        }}
      />

      {/* 3. Semicircular Carved Stone Health & Focus Arch + Curved Ability Pedestal */}
      <svg
        width={1000}
        height={690}
        viewBox="0 0 1000 690"
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 8 }}
      >
        <defs>
          <linearGradient id="hpStone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b8382c" />
            <stop offset="55%" stopColor="#94251e" />
            <stop offset="100%" stopColor="#691511" />
          </linearGradient>
          <linearGradient id="focusStone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b8be3f" />
            <stop offset="55%" stopColor="#949c2b" />
            <stop offset="100%" stopColor="#6b721a" />
          </linearGradient>
          <linearGradient id="greyStone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#898c8a" />
            <stop offset="55%" stopColor="#6b6e6d" />
            <stop offset="100%" stopColor="#4c4f4f" />
          </linearGradient>
          <linearGradient id="zeroStone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#585a5c" />
            <stop offset="100%" stopColor="#323436" />
          </linearGradient>
          <linearGradient id="pedestalStone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#777b7c" />
            <stop offset="100%" stopColor="#4f5355" />
          </linearGradient>
          <filter id="stoneDrop" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000" floodOpacity="0.8" />
          </filter>
        </defs>

        {/* Dark groove backing the arch */}
        <path
          d={archSegmentPath(cx, cy, rIn - 5, rOut + 5, startDeg - 1, startDeg + totalSpan + 1)}
          fill="#0a0e12"
          opacity="0.9"
        />

        {/* Curved Ability Pedestal at bottom of the portrait circle */}
        <path
          d={`M ${cx - 216} 588 Q ${cx} 348 ${cx + 216} 588 Z`}
          fill="url(#pedestalStone)"
          stroke="#191c1e"
          strokeWidth="5"
          filter="url(#stoneDrop)"
        />
        <path
          d={`M ${cx - 208} 584 Q ${cx} 356 ${cx + 208} 584`}
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2.5"
        />

        {/* Carved Stone Track Segments */}
        {segments.map((seg) => {
          const fill =
            seg.kind === 'hp' || seg.kind === 'hp-max'
              ? 'url(#hpStone)'
              : seg.kind === 'focus' || seg.kind === 'focus-max'
              ? 'url(#focusStone)'
              : seg.kind === 'hp-zero' || seg.kind === 'focus-zero'
              ? 'url(#zeroStone)'
              : 'url(#greyStone)';
          return (
            <g key={seg.idx} filter="url(#stoneDrop)">
              <path
                d={archSegmentPath(cx, cy, rIn, rOut, seg.a1, seg.a2)}
                fill={fill}
                stroke="#141414"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Max HP Heart emblem */}
              {seg.kind === 'hp-max' && (
                <path
                  d={`M ${seg.tx} ${seg.ty + 24} L ${seg.tx - 24} ${seg.ty + 2} C ${seg.tx - 32} ${seg.ty - 10} ${seg.tx - 20} ${seg.ty - 26} ${seg.tx - 8} ${seg.ty - 22} C ${seg.tx - 2} ${seg.ty - 20} ${seg.tx} ${seg.ty - 14} ${seg.tx} ${seg.ty - 14} C ${seg.tx} ${seg.ty - 14} ${seg.tx + 2} ${seg.ty - 20} ${seg.tx + 8} ${seg.ty - 22} C ${seg.tx + 20} ${seg.ty - 26} ${seg.tx + 32} ${seg.ty - 10} ${seg.tx + 24} ${seg.ty + 2} Z`}
                  fill="#290a08"
                  stroke="#52120f"
                  strokeWidth="2"
                />
              )}
              {/* Max Focus Lightning emblem */}
              {seg.kind === 'focus-max' && (
                <polygon
                  points={`${seg.tx + 6},${seg.ty - 28} ${seg.tx - 20},${seg.ty + 2} ${seg.tx - 2},${seg.ty + 2} ${seg.tx - 10},${seg.ty + 28} ${seg.tx + 22},${seg.ty - 4} ${seg.tx + 4},${seg.ty - 4}`}
                  fill="#191b06"
                  stroke="#d9e038"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              )}
              {seg.num && (
                <text
                  x={seg.tx}
                  y={seg.ty + 11}
                  textAnchor="middle"
                  fill={
                    seg.kind === 'hp-max'
                      ? '#e04238'
                      : seg.kind === 'focus-max'
                      ? '#f2e84b'
                      : '#ffffff'
                  }
                  stroke="#0e0e0e"
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily="'Russo One', sans-serif"
                  fontSize={
                    seg.kind.includes('zero')
                      ? 25
                      : seg.num.length >= 2 || totalSlots >= 20
                      ? 27
                      : 32
                  }
                >
                  {seg.num}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* 4. Top-Left Identity, Speed, Defense, Skills & Standard Hero Actions */}
      <div className="absolute top-[20px] left-[20px] w-[300px] flex flex-col" style={{ zIndex: 12 }}>
        {/* Name Header */}
        <div className="flex items-start gap-2">
          <div className="mt-1">
            <DungeonEmblem size={36} />
          </div>
          <div className="min-w-0">
            <div className="ted-title text-[38px] leading-[0.95] tracking-tight truncate">
              {data.name || 'HERO NAME'}
            </div>
            <div className="ted-title text-[19px] leading-tight text-slate-100/95 tracking-wide mt-0.5 truncate">
              {data.subtitle || 'RACE CLASS'}
            </div>
          </div>
        </div>

        {/* Speed & Defense Row */}
        <div className="flex items-center gap-5 mt-3.5 pl-1">
          <div className="flex items-center gap-2">
            <img
              src={ICON_MAP['attr_speed'].src}
              alt="Speed"
              className="w-[46px] h-[46px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[44px]">{data.speed}</span>
          </div>
          <div className="flex items-center gap-2">
            <img
              src={ICON_MAP['attr_defense'].src}
              alt="Defense"
              className="w-[46px] h-[46px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[44px]">{data.defense}</span>
          </div>
        </div>

        {/* Skills + 3D Die Cubes */}
        <div className="flex flex-col gap-2.5 mt-5 pl-1">
          {(
            [
              ['skill_strength', 'die_strength', data.strength],
              ['skill_agility', 'die_agility', data.agility],
              ['skill_intellect', 'die_intellect', data.intellect],
            ] as const
          ).map(([hexId, dieId, count]) => (
            <div key={hexId} className="flex items-center gap-2">
              <img
                src={ICON_MAP[hexId].src}
                alt={hexId}
                className="w-[54px] h-[54px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
              />
              <div className="flex items-center gap-1.5">
                {Array.from({ length: count }).map((_, i) => (
                  <img
                    key={i}
                    src={ICON_MAP[dieId].src}
                    alt="Die"
                    className="w-[38px] h-[42px] object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)]"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Standard Hero Free Action (Adjust Die) + Rest Bar */}
        <div className="flex flex-col gap-3 mt-5 pl-1">
          {/* Free Action: -2 Focus -> Adjust die +/- */}
          <div className="relative flex items-center">
            <img
              src={ICON_MAP['free_action'].src}
              alt="Free Action"
              className="relative z-20 h-[62px] object-contain -mr-3 drop-shadow-[0_3px_4px_rgba(0,0,0,0.85)]"
            />
            <SplitChevronBar
              leftTokens={[
                { id: 'adj1', kind: 'text', value: `-${data.adjustFocusCost}`, style: 'white' },
                { id: 'adj2', kind: 'glyph', value: 'hollow_bolt' },
              ]}
              rightTokens={[
                { id: 'adj3', kind: 'icon', value: 'mod_change_die_face' },
              ]}
              leftTone="olive"
              rightTone="grey"
              height={48}
              iconSize={30}
              textSize={26}
              className="pl-2"
            />
          </div>

          {/* Rest Action: +3 HP +5 Focus */}
          <div className="relative flex items-center">
            <img
              src={ICON_MAP['action_rest'].src}
              alt="Rest"
              className="relative z-20 h-[62px] object-contain -mr-3 drop-shadow-[0_3px_4px_rgba(0,0,0,0.85)]"
            />
            <div className="ted-bevel-frame ted-grey-box h-[48px] pl-5 pr-3.5 flex items-center whitespace-nowrap">
              <TokenStrip
                tokens={[
                  { id: 'r1', kind: 'text', value: `+${data.restHealth}`, style: 'red' },
                  { id: 'r2', kind: 'glyph', value: 'solid_heart' },
                  { id: 'r3', kind: 'text', value: `+${data.restFocus}`, style: 'gold' },
                  { id: 'r4', kind: 'glyph', value: 'solid_bolt' },
                ]}
                iconSize={25}
                textSize={24}
                gap={4}
                className="flex-nowrap"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Top-Right Equipment Capacity (Spells & Trinkets) */}
      <div
        className="absolute top-[22px] right-[122px] flex items-center gap-4"
        style={{ zIndex: 12 }}
      >
        <div className="flex items-center gap-1.5">
          <img
            src={ICON_MAP['equip_spell'].src}
            alt="Spells"
            className="h-[34px] object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]"
          />
          <span className="ted-num-white text-[34px]">{data.spellLimit}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <img
            src={ICON_MAP['equip_trinket'].src}
            alt="Trinkets"
            className="h-[34px] object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]"
          />
          <span className="ted-num-white text-[34px]">{data.trinketLimit}</span>
        </div>
      </div>

      {/* 6. Unique Hero Ability inside Bottom Pedestal */}
      <div
        className="absolute flex flex-col items-center justify-center text-center"
        style={{
          left: cx - 185,
          top: 472,
          width: 370,
          zIndex: 14,
        }}
      >
        <div className="ted-title text-[26px] leading-none mb-2">
          {data.abilityName || 'Hero Ability'}
        </div>
        <div className="flex items-center justify-center gap-2">
          {data.abilityTrigger.length > 0 && (
            <>
              <TokenStrip
                tokens={data.abilityTrigger}
                iconSize={46}
                textSize={30}
                gap={3}
              />
              <span className="ted-num-white text-[30px] leading-none">:</span>
            </>
          )}
          {data.abilityCost.length > 0 ? (
            <SplitChevronBar
              leftTokens={data.abilityCost}
              rightTokens={data.abilityEffect}
              leftTone="olive"
              rightTone="grey"
              height={46}
              iconSize={26}
              textSize={24}
            />
          ) : (
            <div className="ted-bevel-frame ted-grey-box h-[46px] px-3 flex items-center">
              <TokenStrip
                tokens={data.abilityEffect}
                iconSize={26}
                textSize={24}
              />
            </div>
          )}
        </div>
      </div>

      {/* 7. Right Edge Garb Parchment Strip */}
      <div
        className="ted-parchment absolute top-0 right-0 bottom-[104px] w-[96px] border-l-[3px] border-[#292017] flex flex-col items-center pt-5"
        style={{ zIndex: 13 }}
      >
        <div className="absolute inset-y-3 inset-x-2.5 border-l-2 border-t-2 border-b-2 border-[#3c2f20]/60 pointer-events-none" />
        <img
          src={ICON_MAP['equip_garb'].src}
          alt="Garb"
          className="w-[54px] object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* 8. Bottom Parchment Strip — 2 Starting Hand Slots */}
      <div
        className="ted-parchment absolute bottom-0 inset-x-0 h-[104px] border-t-[3px] border-[#261d14] grid grid-cols-2"
        style={{ zIndex: 15 }}
      >
        {/* Inner thin border frame */}
        <div className="absolute inset-2.5 border-2 border-[#3c2f20]/55 pointer-events-none" />

        {/* Slot 1 */}
        <div className="relative flex items-center justify-between px-6 border-r-[2.5px] border-[#3c2f20]/70">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={ICON_MAP['equip_hand'].src}
              alt="Hand"
              className="h-[58px] object-contain shrink-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"
            />
            <span className="ted-title text-[30px] truncate">{data.slot1Name || 'Weapon'}</span>
          </div>
          <div className="relative flex items-center shrink-0">
            <img
              src={slot1ActionDef.src}
              alt={slot1ActionDef.label}
              className="relative z-20 h-[68px] object-contain -mr-3 drop-shadow-[0_3px_4px_rgba(0,0,0,0.85)]"
            />
            <div className="ted-bevel-frame ted-grey-box h-[50px] pl-5 pr-3 flex items-center">
              <TokenStrip tokens={data.slot1Tokens} iconSize={34} textSize={26} gap={6} />
            </div>
          </div>
        </div>

        {/* Slot 2 */}
        <div className="relative flex items-center justify-between px-6">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={ICON_MAP['equip_hand'].src}
              alt="Hand"
              className="h-[58px] object-contain shrink-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"
            />
            <span className="ted-title text-[30px] truncate">{data.slot2Name || 'Skill'}</span>
          </div>
          <div className="relative flex items-center shrink-0">
            <img
              src={slot2ActionDef.src}
              alt={slot2ActionDef.label}
              className="relative z-20 h-[68px] object-contain -mr-3 drop-shadow-[0_3px_4px_rgba(0,0,0,0.85)]"
            />
            {data.slot2Cost.length > 0 ? (
              <SplitChevronBar
                leftTokens={data.slot2Cost}
                rightTokens={data.slot2Tokens}
                leftTone="olive"
                rightTone="grey"
                height={50}
                iconSize={30}
                textSize={25}
                className="pl-2"
              />
            ) : (
              <div className="ted-bevel-frame ted-grey-box h-[50px] pl-5 pr-3 flex items-center">
                <TokenStrip tokens={data.slot2Tokens} iconSize={32} textSize={25} gap={5} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
