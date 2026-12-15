import React from 'react';
import { ArtConfig, EffectToken, SkillType } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';

export const SKILL_ICON_ID: Record<SkillType, string> = {
  strength: 'skill_strength',
  agility: 'skill_agility',
  intellect: 'skill_intellect',
  any: 'skill_any',
};

/** Background layer holding the uploaded art strictly BEHIND all icons/frames/text */
export const CardArtworkLayer: React.FC<{
  art: ArtConfig;
  className?: string;
  defaultFallback?: React.ReactNode;
}> = ({ art, className = '', defaultFallback }) => {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      style={{ zIndex: 0 }}
    >
      {art.dataUrl ? (
        <img
          src={art.dataUrl}
          alt="Card Artwork"
          className="w-full h-full object-cover"
          style={{
            transform: `translate(${art.offsetX}%, ${art.offsetY}%) scale(${art.scale / 100})`,
            transformOrigin: 'center center',
          }}
        />
      ) : (
        defaultFallback ?? null
      )}
    </div>
  );
};

/** Iconic Tiny Epic Dungeons "D" with crossed sword emblem in top-left of Hero/Boss/Minion/Goblin */
export const DungeonEmblem: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]"
  >
    {/* Shield-like blue D */}
    <path
      d="M7 7 L20 7 C29 7 33 13 33 20 C33 27 29 33 20 33 L7 33 Z"
      fill="#385b8a"
      stroke="#c7d7eb"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M14 13 L19 13 C24 13 26 16 26 20 C26 24 24 27 19 27 L14 27 Z"
      fill="#16273d"
      stroke="#84a8d1"
      strokeWidth="1.2"
    />
    {/* Diagonal sword piercing D */}
    <line x1="6" y1="34" x2="32" y2="8" stroke="#dce4ee" strokeWidth="3" strokeLinecap="round" />
    <line x1="25" y1="7" x2="33" y2="15" stroke="#d4943a" strokeWidth="3" strokeLinecap="round" />
    <circle cx="33" cy="7" r="2.5" fill="#e6b057" stroke="#2a1a08" strokeWidth="1" />
  </svg>
);

/** Ornate concave-corner thin black border frame from Loot & Spell cards */
export const NotchedCardBorder: React.FC<{ inset?: number }> = ({ inset = 18 }) => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    viewBox="0 0 600 600"
    preserveAspectRatio="none"
    style={{ zIndex: 15 }}
  >
    <path
      d={`
        M ${inset + 24} ${inset}
        L ${600 - inset - 24} ${inset}
        A 24 24 0 0 0 ${600 - inset} ${inset + 24}
        L ${600 - inset} ${600 - inset - 24}
        A 24 24 0 0 0 ${600 - inset - 24} ${600 - inset}
        L ${inset + 24} ${600 - inset}
        A 24 24 0 0 0 ${inset} ${600 - inset - 24}
        L ${inset} ${inset + 24}
        A 24 24 0 0 0 ${inset + 24} ${inset}
        Z
      `}
      fill="none"
      stroke="#1e1b18"
      strokeWidth="3.2"
      opacity="0.88"
    />
  </svg>
);

/** Authentic TED vector glyphs used directly inside card bars */
export const CardGlyph: React.FC<{ glyph: string; size?: number }> = ({
  glyph,
  size = 28,
}) => {
  switch (glyph) {
    case 'hollow_heart':
      return (
        <svg width={size} height={size} viewBox="0 0 36 34" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
          <path
            d="M18 30 L5 17 C1 13 2 6 8 4 C12 3 16 6 18 9 C20 6 24 3 28 4 C34 6 35 13 31 17 Z"
            fill="#7b1b1b"
            stroke="#f0f0f0"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'solid_heart':
      return (
        <svg width={size} height={size} viewBox="0 0 36 34" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
          <path
            d="M18 30 L5 17 C1 13 2 6 8 4 C12 3 16 6 18 9 C20 6 24 3 28 4 C34 6 35 13 31 17 Z"
            fill="#cc2222"
            stroke="#2a0a0a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hollow_bolt':
      return (
        <svg width={size * 0.82} height={size} viewBox="0 0 28 36" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          <polygon
            points="16,2 4,19 13,19 8,34 24,15 15,15"
            fill="#6c702d"
            stroke="#eef0dc"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'solid_bolt':
      return (
        <svg width={size * 0.82} height={size} viewBox="0 0 28 36" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
          <polygon
            points="16,2 4,19 13,19 8,34 24,15 15,15"
            fill="#e5be2c"
            stroke="#3a2a04"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'goblin_head':
      return (
        <svg width={size} height={size} viewBox="0 0 38 38" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
          <path
            d="M5 7 L11 14 C14 11 24 11 27 14 L33 7 L31 22 L19 34 L7 22 Z"
            fill="#7cc235"
            stroke="#141a0d"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="11,18 17,20 12,21" fill="#111" />
          <polygon points="27,18 21,20 26,21" fill="#111" />
          <path d="M12 27 L15 24 L17 27 L19 24 L21 27 L23 24 L26 27" fill="none" stroke="#111" strokeWidth="2" />
        </svg>
      );
    case 'goblin_slashed':
      return (
        <svg width={size} height={size} viewBox="0 0 38 38" className="shrink-0">
          <path
            d="M5 7 L11 14 C14 11 24 11 27 14 L33 7 L31 22 L19 34 L7 22 Z"
            fill="#7cc235"
            stroke="#141a0d"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon points="11,18 17,20 12,21" fill="#111" />
          <polygon points="27,18 21,20 26,21" fill="#111" />
          <line x1="4" y1="34" x2="34" y2="4" stroke="#d92b2b" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      );
    case 'loot_or_spell':
      return (
        <span className="inline-flex items-center gap-0.5 shrink-0">
          <span className="ted-num text-black font-black" style={{ fontSize: size * 0.72 }}>+</span>
          <svg width={size * 0.92} height={size * 0.92} viewBox="0 0 32 32" className="shrink-0">
            <polygon points="16,2 30,12 25,30 7,30 2,12" fill="#b47e42" stroke="#1a120a" strokeWidth="2.2" />
            <circle cx="16" cy="19" r="6" fill="#d8a86a" stroke="#1a120a" strokeWidth="1.6" />
            <rect x="13" y="10" width="6" height="4" rx="1" fill="#d8a86a" stroke="#1a120a" strokeWidth="1.5" />
          </svg>
          <span className="ted-num text-black font-black" style={{ fontSize: size * 0.82 }}>/</span>
          <svg width={size * 0.92} height={size * 0.92} viewBox="0 0 32 32" className="shrink-0">
            <polygon points="16,2 30,12 25,30 7,30 2,12" fill="#5cb8e6" stroke="#102230" strokeWidth="2.2" />
            <path d="M16 7 L19 14 L26 17 L19 20 L16 27 L13 20 L6 17 L13 14 Z" fill="#d8f4ff" stroke="#102230" strokeWidth="1.3" />
          </svg>
        </span>
      );
    case 'pickup_loot':
      return (
        <span className="inline-flex items-center shrink-0">
          <svg width={size * 1.15} height={size} viewBox="0 0 40 34" className="shrink-0">
            <path d="M5 27 C4 14 11 9 18 10" fill="none" stroke="#28a745" strokeWidth="4" strokeLinecap="round" />
            <polygon points="16,5 24,10 16,15" fill="#28a745" />
            <polygon points="26,5 38,14 33,31 19,31 14,14" fill="#a58e76" stroke="#1a1410" strokeWidth="2" />
            <circle cx="26" cy="21" r="5" fill="#cbb69d" stroke="#1a1410" strokeWidth="1.5" />
          </svg>
        </span>
      );
    case 'check_green':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]">
          <path
            d="M5 19 L14 28 L31 8"
            fill="none"
            stroke="#111"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 19 L14 28 L31 8"
            fill="none"
            stroke="#22b14c"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cross_red':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]">
          <path
            d="M8 8 L28 28 M28 8 L8 28"
            fill="none"
            stroke="#111"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M8 8 L28 28 M28 8 L8 28"
            fill="none"
            stroke="#d92525"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'white_sword':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
          <path
            d="M25 4 L28 4 L27 9 L14 22 L17 25 L15 27 L11 23 L7 27 L5 25 L9 21 L5 17 L7 15 L10 18 L23 5 Z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'white_bow':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
          <path d="M9 6 C21 6 26 13 26 23" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="9" y1="6" x2="26" y2="23" stroke="#d9d9d9" strokeWidth="1.2" />
          <line x1="7" y1="25" x2="25" y2="7" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="27,5 20,7 25,12" fill="#ffffff" />
        </svg>
      );
    case 'white_hand':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
          <path
            d="M11 16 L11 7 C11 5.8 13 5.8 13 7 L13 13 L14.5 13 L14.5 5.5 C14.5 4.2 16.5 4.2 16.5 5.5 L16.5 13 L18 13 L18 6.5 C18 5.2 20 5.2 20 6.5 L20 14 L21.5 14 L21.5 9.5 C21.5 8.2 23.5 8.2 23.5 9.5 L23.5 19 C23.5 24 20 27 15.5 27 C11 27 8.5 24 7.5 19 L6 15 C5.4 13.8 7.2 12.8 8 14 L11 16 Z"
            fill="#ffffff"
          />
          <rect x="13" y="17" width="6" height="6" transform="rotate(45 16 20)" fill="#222" />
        </svg>
      );
    case 'hero_helmet':
      return (
        <svg width={size} height={size} viewBox="0 0 32 34" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
          <path
            d="M6 5 L26 5 L28 24 L16 31 L4 24 Z"
            fill="#2b7ac9"
            stroke="#eef6ff"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M10 12 L22 12 L22 16 L18 16 L18 25 L14 25 L14 16 L10 16 Z" fill="#eef6ff" />
        </svg>
      );
    case 'altar_seal':
      return (
        <svg width={size} height={size} viewBox="0 0 44 44" className="shrink-0">
          <circle cx="22" cy="22" r="19" fill="rgba(40,34,26,0.5)" stroke="#f2eadc" strokeWidth="2.2" />
          <circle cx="22" cy="22" r="13" fill="none" stroke="#f2eadc" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="22,4 25,13 34,10 29,18 38,22 29,26 34,34 25,31 22,40 19,31 10,34 15,26 6,22 15,18 10,10 19,13" fill="none" stroke="#f2eadc" strokeWidth="1.6" />
          <ellipse cx="22" cy="22" rx="3.2" ry="7" fill="#f2eadc" />
        </svg>
      );
    case 'room_arch':
      return (
        <svg width={size} height={size} viewBox="0 0 42 42" className="shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          <rect x="7" y="7" width="28" height="28" transform="rotate(45 21 21)" fill="#3b5163" stroke="#111920" strokeWidth="2.6" />
          <rect x="10" y="10" width="22" height="22" transform="rotate(45 21 21)" fill="none" stroke="#89a8bf" strokeWidth="1.3" />
          <path d="M15 27 L15 19 C15 15 18 13 21 13 C24 13 27 15 27 19 L27 27" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'gain_potion':
      return (
        <span className="inline-flex items-center gap-0.5 shrink-0">
          <span className="ted-num text-black font-black" style={{ fontSize: size * 0.72 }}>+</span>
          <svg width={size * 0.96} height={size * 0.96} viewBox="0 0 36 36" className="shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
            <polygon
              points="18,2 34,13 28,33 8,33 2,13"
              fill="#d580d8"
              stroke="#1b091e"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <polygon
              points="18,5 31,14 26,30 10,30 5,14"
              fill="none"
              stroke="#f2c4f5"
              strokeWidth="1"
              opacity="0.7"
            />
            <g transform="rotate(-22 18 20)">
              <rect x="15" y="7" width="6" height="4" rx="1" fill="#8b3396" stroke="#1b091e" strokeWidth="1.5" />
              <rect x="14" y="10" width="8" height="3" rx="1" fill="#b452bf" stroke="#1b091e" strokeWidth="1.4" />
              <circle cx="18" cy="21" r="8" fill="#8f2799" stroke="#1b091e" strokeWidth="2" />
              <path d="M11.5 22 A7 7 0 0 0 24.5 22 Z" fill="#5e1369" />
              <circle cx="15" cy="18" r="1.8" fill="#f7c8fa" opacity="0.85" />
            </g>
          </svg>
        </span>
      );
    case 'move_hand':
      return (
        <svg width={size * 1.15} height={size} viewBox="0 0 46 40" className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">
          {/* Curved green/teal directional move arrow arching right */}
          <path
            d="M8 14 C16 4, 28 4, 34 11"
            fill="none"
            stroke="#101820"
            strokeWidth="6.2"
            strokeLinecap="round"
          />
          <path
            d="M8 14 C16 4, 28 4, 34 11"
            fill="none"
            stroke="#4cd468"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <polygon
            points="31,4 42,13 29,16"
            fill="#4cd468"
            stroke="#101820"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Stylized silver-blue gauntlet/hand moving piece */}
          <path
            d="M15 24 L15 16 C15 14.5 17.5 14.5 17.5 16 L17.5 21 L19.2 21 L19.2 14 C19.2 12.5 21.8 12.5 21.8 14 L21.8 21 L23.5 21 L23.5 15 C23.5 13.5 26 13.5 26 15 L26 22 L27.6 22 L27.6 18 C27.6 16.5 30 16.5 30 18 L30 27 C30 33 26.2 36.5 21 36.5 C15.8 36.5 12.2 33 11 27.5 L9.5 23 C8.8 21.4 11 20.2 12.2 21.8 L15 24 Z"
            fill="#8fb4d8"
            stroke="#111a24"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
};

/** Renders a sequence of EffectTokens in authentic TED style */
export const TokenStrip: React.FC<{
  tokens: EffectToken[];
  iconSize?: number;
  textSize?: number;
  gap?: number;
  className?: string;
}> = ({ tokens, iconSize = 28, textSize = 24, gap = 4, className = '' }) => {
  return (
    <div
      className={`inline-flex items-center justify-center flex-wrap ${className}`}
      style={{ gap: `${gap}px` }}
    >
      {tokens.map((tok) => {
        if (tok.kind === 'icon') {
          const def = ICON_MAP[tok.value];
          if (!def) return null;
          return (
            <img
              key={tok.id}
              src={def.src}
              alt={def.label}
              style={{ height: iconSize, width: 'auto' }}
              className="object-contain shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]"
            />
          );
        }
        if (tok.kind === 'glyph') {
          return <CardGlyph key={tok.id} glyph={tok.value} size={iconSize} />;
        }
        // Text / Stat badge
        const st = tok.style ?? 'black';
        if (st === 'grey-box') {
          return (
            <span
              key={tok.id}
              className="ted-num-white inline-flex items-center justify-center px-1.5 rounded-[2px] border border-[#525252] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_1px_2px_rgba(0,0,0,0.6)]"
              style={{
                background: 'linear-gradient(180deg, #989898 0%, #717171 100%)',
                fontSize: textSize * 0.86,
                minWidth: iconSize * 0.95,
                height: iconSize * 0.95,
              }}
            >
              {tok.value}
            </span>
          );
        }
        if (st === 'orange-box') {
          return (
            <span
              key={tok.id}
              className="ted-num-white inline-flex items-center justify-center px-1.5 rounded-[2px] border border-[#804008] shadow-[inset_0_1px_0_rgba(255,220,160,0.5),0_1px_2px_rgba(0,0,0,0.6)]"
              style={{
                background: 'linear-gradient(180deg, #dc8426 0%, #b56112 100%)',
                fontSize: textSize * 0.88,
                minWidth: iconSize * 0.98,
                height: iconSize * 0.95,
              }}
            >
              {tok.value}
            </span>
          );
        }
        if (st === 'white') {
          return (
            <span
              key={tok.id}
              className="ted-num-white leading-none"
              style={{ fontSize: textSize }}
            >
              {tok.value}
            </span>
          );
        }
        const colorMap: Record<string, string> = {
          black: '#111111',
          red: '#c91c1c',
          gold: '#9c7818',
          green: '#1e8537',
        };
        return (
          <span
            key={tok.id}
            className="ted-num leading-none"
            style={{
              fontSize: textSize,
              color: colorMap[st] ?? '#111111',
              textShadow:
                st === 'gold' || st === 'red'
                  ? '0 1px 0 rgba(0,0,0,0.35)'
                  : 'none',
            }}
          >
            {tok.value}
          </span>
        );
      })}
    </div>
  );
};

/** Authentic TED Skill Check Bar: [Overlapping Action Shield] [Light Chevron: range + Skill] [Dark Right: Target #] */
export const SkillCheckBar: React.FC<{
  actionIconId: string;
  skill: SkillType;
  targetNumber: number;
  rangeTokens?: EffectToken[];
  scale?: number;
}> = ({ actionIconId, skill, targetNumber, rangeTokens = [], scale = 1 }) => {
  const actionDef = ICON_MAP[actionIconId];
  const skillDef = ICON_MAP[SKILL_ICON_ID[skill]];
  const h = Math.round(62 * scale);
  return (
    <div className="relative inline-flex items-center" style={{ height: h }}>
      {/* Action badge overlapping left edge */}
      {actionDef && (
        <img
          src={actionDef.src}
          alt={actionDef.label}
          className="relative z-20 object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.85)]"
          style={{ height: Math.round(76 * scale), marginRight: Math.round(-14 * scale) }}
        />
      )}
      <div
        className="ted-bevel-frame relative flex items-stretch overflow-hidden"
        style={{ height: h }}
      >
        {/* Light grey chevron section */}
        <div
          className="ted-grey-box flex items-center gap-1 pr-5"
          style={{
            paddingLeft: Math.round(20 * scale),
            clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
            zIndex: 2,
          }}
        >
          {rangeTokens.length > 0 && (
            <TokenStrip
              tokens={rangeTokens}
              iconSize={Math.round(34 * scale)}
              textSize={Math.round(30 * scale)}
              gap={5}
              className="flex-nowrap"
            />
          )}
          {skillDef && (
            <img
              src={skillDef.src}
              alt={skillDef.label}
              style={{ height: Math.round(42 * scale) }}
              className="object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
            />
          )}
        </div>
        {/* Dark target number section */}
        <div
          className="ted-dark-box flex items-center justify-center"
          style={{
            marginLeft: -15,
            paddingLeft: Math.round(22 * scale),
            paddingRight: Math.round(18 * scale),
            minWidth: Math.round(64 * scale),
          }}
        >
          <span
            className="ted-num-white"
            style={{ fontSize: Math.round(38 * scale) }}
          >
            {targetNumber}
          </span>
        </div>
      </div>
    </div>
  );
};

/** Authentic TED Split Chevron Bar: Left chevron (olive/grey/red) pointing into Right box (grey/red/dark) */
export const SplitChevronBar: React.FC<{
  leftTokens: EffectToken[];
  rightTokens: EffectToken[];
  leftTone?: 'grey' | 'olive' | 'red';
  rightTone?: 'grey' | 'red' | 'dark';
  height?: number;
  iconSize?: number;
  textSize?: number;
  frame?: 'bevel' | 'wood';
  className?: string;
}> = ({
  leftTokens,
  rightTokens,
  leftTone = 'grey',
  rightTone = 'red',
  height = 56,
  iconSize = 30,
  textSize = 28,
  frame = 'bevel',
  className = '',
}) => {
  const leftClass =
    leftTone === 'olive'
      ? 'ted-olive-box'
      : leftTone === 'red'
      ? 'ted-red-box'
      : 'ted-grey-box';
  const rightClass =
    rightTone === 'red'
      ? 'ted-red-box'
      : rightTone === 'dark'
      ? 'ted-dark-box'
      : 'ted-grey-box';

  return (
    <div
      className={`${frame === 'wood' ? 'ted-wood-frame' : 'ted-bevel-frame'} inline-flex items-stretch overflow-hidden ${className}`}
      style={{ height }}
    >
      <div
        className={`${leftClass} flex items-center justify-center pl-3 pr-6`}
        style={{
          clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
          zIndex: 2,
        }}
      >
        <TokenStrip tokens={leftTokens} iconSize={iconSize} textSize={textSize} gap={4} />
      </div>
      <div
        className={`${rightClass} flex-1 flex items-center justify-center pl-6 pr-3.5`}
        style={{ marginLeft: -15 }}
      >
        <TokenStrip tokens={rightTokens} iconSize={iconSize} textSize={textSize} gap={4} />
      </div>
    </div>
  );
};
