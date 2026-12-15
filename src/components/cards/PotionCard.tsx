import React from 'react';
import { ArtConfig, PotionCardData } from '../../types/cards';
import { CardArtworkLayer, NotchedCardBorder, TokenStrip } from './CardPrimitives';

interface Props {
  data: PotionCardData;
  art: ArtConfig;
}

/** Official Potions & Perils Peril badge: lavender beveled square with '!' + curved reveal arrow */
const PerilRevealBadge: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg
    width={Math.round(size * 1.28)}
    height={size}
    viewBox="0 0 64 50"
    className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]"
  >
    <defs>
      <linearGradient id="perilSqBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d79ce2" />
        <stop offset="55%" stopColor="#ad65bc" />
        <stop offset="100%" stopColor="#7f3b8f" />
      </linearGradient>
    </defs>
    {/* Beveled purple square */}
    <rect
      x="4"
      y="6"
      width="38"
      height="38"
      rx="3"
      fill="url(#perilSqBg)"
      stroke="#140618"
      strokeWidth="3.5"
    />
    <rect
      x="8"
      y="10"
      width="30"
      height="30"
      rx="1.5"
      fill="none"
      stroke="rgba(255,240,255,0.45)"
      strokeWidth="1.5"
    />
    {/* Exclamation mark */}
    <path
      d="M20.2 13 L25.8 13 L24.9 28.5 L21.1 28.5 Z"
      fill="#16071a"
    />
    <circle cx="23" cy="34.2" r="3" fill="#16071a" />

    {/* Curved flip/reveal arrow on top-right */}
    <path
      d="M36 9 C48 3, 56 9, 55 21"
      fill="none"
      stroke="#140618"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M36 9 C48 3, 56 9, 55 21"
      fill="none"
      stroke="#f2e3f7"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <polygon
      points="48,18 61,19 54,29"
      fill="#f2e3f7"
      stroke="#140618"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

/** Official Potions & Perils tiny metallic flask + 'P' mini-expansion emblem (top-right) */
const PotionExpansionEmblem: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    className="shrink-0 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]"
  >
    <defs>
      <radialGradient id="expFlask" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#d8dfe6" />
        <stop offset="55%" stopColor="#7c8794" />
        <stop offset="100%" stopColor="#3c434d" />
      </radialGradient>
    </defs>
    <g transform="rotate(24 22 24)">
      <rect x="18" y="4" width="8" height="5" rx="1.5" fill="#9c7a52" stroke="#140818" strokeWidth="2" />
      <rect x="16.5" y="8.5" width="11" height="4" rx="1.5" fill="#b4bec9" stroke="#140818" strokeWidth="2" />
      <circle cx="22" cy="25" r="13" fill="url(#expFlask)" stroke="#140818" strokeWidth="2.6" />
      <path d="M11 26 A11 11 0 0 0 33 26 Z" fill="#4f5a66" opacity="0.55" />
    </g>
    <text
      x="21.5"
      y="30.5"
      textAnchor="middle"
      fill="#ffffff"
      stroke="#140818"
      strokeWidth="3.2"
      paintOrder="stroke"
      fontFamily="'Russo One', sans-serif"
      fontSize="16"
    >
      P
    </text>
  </svg>
);

/** Official Tilted Purple Potion Equipment Slot Icon (next to Potion name) */
const PotionSlotFlaskIcon: React.FC<{ size?: number }> = ({ size = 68 }) => (
  <svg
    width={Math.round(size * 0.86)}
    height={size}
    viewBox="0 0 60 70"
    className="shrink-0 drop-shadow-[0_3px_4px_rgba(0,0,0,0.75)]"
  >
    <defs>
      <radialGradient id="slotPotionGlass" cx="34%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#f4b3f7" />
        <stop offset="45%" stopColor="#b54ec2" />
        <stop offset="85%" stopColor="#6e1e7a" />
        <stop offset="100%" stopColor="#430d4c" />
      </radialGradient>
      <linearGradient id="slotPotionLiquid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d95ce6" />
        <stop offset="100%" stopColor="#6a1578" />
      </linearGradient>
    </defs>
    <g transform="rotate(-18 30 38)">
      {/* Cork stopper */}
      <path
        d="M24 6 L36 6 L34.5 14 L25.5 14 Z"
        fill="#a37244"
        stroke="#1b0a1f"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Bottle neck & lip */}
      <rect
        x="21"
        y="13"
        width="18"
        height="5.5"
        rx="2.5"
        fill="#d796e0"
        stroke="#1b0a1f"
        strokeWidth="2.6"
      />
      <rect
        x="24.5"
        y="18"
        width="11"
        height="8"
        fill="#b86cc4"
        stroke="#1b0a1f"
        strokeWidth="2.4"
      />
      {/* Round potion bulb */}
      <circle
        cx="30"
        cy="43"
        r="20"
        fill="url(#slotPotionGlass)"
        stroke="#1b0a1f"
        strokeWidth="3.4"
      />
      {/* Inner liquid swirl */}
      <path
        d="M12.5 44 C19 40, 26 48, 33 44 C39 41, 44 43, 47.5 44 A17.5 17.5 0 0 1 12.5 44 Z"
        fill="url(#slotPotionLiquid)"
        opacity="0.82"
      />
      {/* Gloss highlights */}
      <ellipse
        cx="21"
        cy="34"
        rx="4"
        ry="7"
        transform="rotate(24 21 34)"
        fill="#ffffff"
        opacity="0.55"
      />
      <circle cx="24" cy="49" r="2.2" fill="#f9d9fc" opacity="0.6" />
    </g>
  </svg>
);

/** Official Orange Free Action — Drink Potion Shield (overlaps left edge of effect box) */
const DrinkPotionShield: React.FC<{ height?: number }> = ({ height = 98 }) => (
  <svg
    width={Math.round(height * 0.8)}
    height={height}
    viewBox="0 0 80 100"
    className="shrink-0 drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]"
  >
    <defs>
      <linearGradient id="drinkShieldBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f5a638" />
        <stop offset="48%" stopColor="#d97716" />
        <stop offset="100%" stopColor="#9e4a07" />
      </linearGradient>
      <linearGradient id="drinkShieldRim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd788" />
        <stop offset="100%" stopColor="#7a3404" />
      </linearGradient>
      <radialGradient id="drinkFlaskFill" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="68%" stopColor="#f0e8dc" />
        <stop offset="100%" stopColor="#c7baa8" />
      </radialGradient>
    </defs>

    {/* Tapered Free Action Shield Silhouette */}
    <path
      d="M12 6 C28 2, 52 2, 68 6 L75 18 L66 74 C64 84, 52 92, 40 96 C28 92, 16 84, 14 74 L5 18 Z"
      fill="url(#drinkShieldBg)"
      stroke="#1e0d04"
      strokeWidth="4.8"
      strokeLinejoin="round"
    />
    {/* Inner beveled highlight rim */}
    <path
      d="M16 11 C30 8, 50 8, 64 11 L69 20 L61 72 C59 80, 49 87, 40 90 C31 87, 21 80, 19 72 L11 20 Z"
      fill="none"
      stroke="url(#drinkShieldRim)"
      strokeWidth="2.4"
      opacity="0.85"
    />

    {/* White/Cream Tilted Potion Flask inside shield */}
    <g transform="rotate(14 40 50)">
      {/* Cork */}
      <rect
        x="34"
        y="17"
        width="12"
        height="7"
        rx="2"
        fill="#e6d6c0"
        stroke="#2b1407"
        strokeWidth="2.6"
      />
      {/* Neck rim */}
      <rect
        x="31"
        y="23"
        width="18"
        height="5.5"
        rx="2.5"
        fill="#ffffff"
        stroke="#2b1407"
        strokeWidth="2.6"
      />
      {/* Neck */}
      <rect
        x="34.5"
        y="28"
        width="11"
        height="8"
        fill="#f2ece2"
        stroke="#2b1407"
        strokeWidth="2.4"
      />
      {/* Round Flask Belly */}
      <circle
        cx="40"
        cy="54"
        r="20.5"
        fill="url(#drinkFlaskFill)"
        stroke="#2b1407"
        strokeWidth="3.2"
      />
      {/* Liquid surface line */}
      <path
        d="M23 55 C29 51, 37 59, 44 55 C50 52, 54 54, 57 55 A17.5 17.5 0 0 1 23 55 Z"
        fill="#e3cbb0"
        opacity="0.7"
      />
      {/* Specular shine */}
      <ellipse
        cx="31"
        cy="45"
        rx="3.5"
        ry="6.5"
        transform="rotate(24 31 45)"
        fill="#ffffff"
        opacity="0.9"
      />
    </g>
  </svg>
);

export const PotionCard: React.FC<Props> = ({ data, art }) => {
  const inset = 24;
  const perilBottom = 114;

  return (
    <div
      className="ted-potion-bg relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{ width: 600, height: 600 }}
    >
      {/* 1. Uploaded Potion Artwork (sits behind borders, peril band, title, and action bar) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pt-12 pb-16 opacity-20">
            <div className="text-center text-purple-100">
              <div className="text-7xl mb-2">🧪</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DA POÇÃO</div>
            </div>
          </div>
        }
      />

      {/* 2. Subtle Deep Plum Outer Margin Tint (matches official print frame outside notched border) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        viewBox="0 0 600 600"
        style={{ zIndex: 14 }}
      >
        <defs>
          <mask id="potionOuterMarginMask">
            <rect width="600" height="600" fill="white" />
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
              fill="black"
            />
          </mask>
        </defs>
        <rect
          width="600"
          height="600"
          fill="#35113a"
          opacity="0.58"
          mask="url(#potionOuterMarginMask)"
        />
      </svg>

      {/* 3. Top Dark Purple Peril Band (clipped cleanly to the top concave corners of notched border) */}
      {data.hasPeril && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          viewBox="0 0 600 600"
          style={{ zIndex: 14 }}
        >
          <defs>
            <linearGradient id="perilBandGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#481850" />
              <stop offset="55%" stopColor="#35103c" />
              <stop offset="100%" stopColor="#26092b" />
            </linearGradient>
          </defs>
          <path
            d={`
              M ${inset + 24} ${inset}
              L ${600 - inset - 24} ${inset}
              A 24 24 0 0 0 ${600 - inset} ${inset + 24}
              L ${600 - inset} ${perilBottom}
              L ${inset} ${perilBottom}
              L ${inset} ${inset + 24}
              A 24 24 0 0 0 ${inset + 24} ${inset}
              Z
            `}
            fill="url(#perilBandGrad)"
          />
          {/* Crisp dark horizontal divider separating Peril header from potion body */}
          <line
            x1={inset}
            y1={perilBottom}
            x2={600 - inset}
            y2={perilBottom}
            stroke="#19081d"
            strokeWidth="3.2"
          />
        </svg>
      )}

      {/* 4. Ornate Concave-Corner Thin Black Inner Border */}
      <NotchedCardBorder inset={inset} />

      {/* 5. Top Peril Header Contents: [!↪] : [Peril Tokens] ... [P Badge] */}
      {data.hasPeril && (
        <div
          className="absolute left-[42px] right-[40px] flex items-center justify-between gap-2"
          style={{
            top: inset,
            height: perilBottom - inset,
            zIndex: 18,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <PerilRevealBadge size={48} />
            <span className="ted-num-white text-[40px] leading-none -ml-1">:</span>
            <TokenStrip
              tokens={data.perilTokens}
              iconSize={44}
              textSize={36}
              gap={6}
              className="flex-nowrap"
            />
          </div>
          {data.showExpansionBadge && <PotionExpansionEmblem size={42} />}
        </div>
      )}

      {/* 6. Upper-Left Potion Slot Icon + Potion Name (+ optional subtitle) */}
      <div
        className="absolute left-[46px] right-[44px] flex items-start gap-3"
        style={{
          top: data.hasPeril ? perilBottom + 16 : 44,
          zIndex: 18,
        }}
      >
        <PotionSlotFlaskIcon size={68} />
        <div className="min-w-0 pt-1">
          <div className="ted-title text-[46px] leading-[0.95] break-words">
            {data.name || 'POTION NAME'}
          </div>
          {data.subtitle.trim() && (
            <div
              className="font-fantasy text-[20px] font-bold text-[#f4e4f7] leading-tight mt-1 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]"
              style={{
                textShadow:
                  '0 1px 0 rgba(0,0,0,0.95), 1px 0 0 rgba(0,0,0,0.85), -1px 0 0 rgba(0,0,0,0.85), 0 2px 4px rgba(0,0,0,0.8)',
              }}
            >
              {data.subtitle}
            </div>
          )}
        </div>
        {!data.hasPeril && data.showExpansionBadge && (
          <div className="ml-auto shrink-0 pt-1">
            <PotionExpansionEmblem size={42} />
          </div>
        )}
      </div>

      {/* 7. Bottom-Right: Free Action — Drink Potion Shield + Grey Effect Box */}
      <div
        className="absolute right-[46px] bottom-[52px] flex items-center"
        style={{ zIndex: 18 }}
      >
        <div className="relative z-20 -mr-4">
          <DrinkPotionShield height={98} />
        </div>
        <div className="ted-bevel-frame ted-grey-box min-h-[76px] min-w-[175px] pl-9 pr-5 py-1.5 flex items-center justify-center">
          <TokenStrip tokens={data.effectTokens} iconSize={46} textSize={38} gap={7} />
        </div>
      </div>
    </div>
  );
};
