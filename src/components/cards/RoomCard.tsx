import React from 'react';
import { ArtConfig, RoomCardData } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  CardGlyph,
  SkillCheckBar,
  SplitChevronBar,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: RoomCardData;
  art: ArtConfig;
}

/** Renders authentic stone dungeon perimeter walls with toggleable open glowing corridors on each edge */
const DungeonWallsOverlay: React.FC<{
  exits: RoomCardData['exits'];
}> = ({ exits }) => {
  const wallThick = 58;
  const doorStart = 215;
  const doorEnd = 385;

  return (
    <svg
      width={600}
      height={600}
      viewBox="0 0 600 600"
      className="absolute inset-0 pointer-events-none select-none"
      style={{ zIndex: 8 }}
    >
      <defs>
        <linearGradient id="stoneWallTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121c22" />
          <stop offset="68%" stopColor="#354652" />
          <stop offset="100%" stopColor="#5e7280" />
        </linearGradient>
        <linearGradient id="stoneWallBottom" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#121c22" />
          <stop offset="68%" stopColor="#354652" />
          <stop offset="100%" stopColor="#5e7280" />
        </linearGradient>
        <linearGradient id="stoneWallLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#121c22" />
          <stop offset="68%" stopColor="#354652" />
          <stop offset="100%" stopColor="#5e7280" />
        </linearGradient>
        <linearGradient id="stoneWallRight" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#121c22" />
          <stop offset="68%" stopColor="#354652" />
          <stop offset="100%" stopColor="#5e7280" />
        </linearGradient>
        <radialGradient id="corridorGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e5f0b8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8ba9bd" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* TOP WALL */}
      {exits.top ? (
        <>
          <rect x="0" y="0" width={doorStart} height={wallThick} fill="url(#stoneWallTop)" stroke="#0d1418" strokeWidth="3" />
          <rect x={doorEnd} y="0" width={600 - doorEnd} height={wallThick} fill="url(#stoneWallTop)" stroke="#0d1418" strokeWidth="3" />
          <rect x={doorStart} y="0" width={doorEnd - doorStart} height={wallThick + 18} fill="url(#corridorGlow)" />
        </>
      ) : (
        <rect x="0" y="0" width="600" height={wallThick} fill="url(#stoneWallTop)" stroke="#0d1418" strokeWidth="3" />
      )}

      {/* BOTTOM WALL */}
      {exits.bottom ? (
        <>
          <rect x="0" y={600 - wallThick} width={doorStart} height={wallThick} fill="url(#stoneWallBottom)" stroke="#0d1418" strokeWidth="3" />
          <rect x={doorEnd} y={600 - wallThick} width={600 - doorEnd} height={wallThick} fill="url(#stoneWallBottom)" stroke="#0d1418" strokeWidth="3" />
          <rect x={doorStart} y={600 - wallThick - 18} width={doorEnd - doorStart} height={wallThick + 18} fill="url(#corridorGlow)" />
        </>
      ) : (
        <rect x="0" y={600 - wallThick} width="600" height={wallThick} fill="url(#stoneWallBottom)" stroke="#0d1418" strokeWidth="3" />
      )}

      {/* LEFT WALL */}
      {exits.left ? (
        <>
          <rect x="0" y="0" width={wallThick} height={doorStart} fill="url(#stoneWallLeft)" stroke="#0d1418" strokeWidth="3" />
          <rect x="0" y={doorEnd} width={wallThick} height={600 - doorEnd} fill="url(#stoneWallLeft)" stroke="#0d1418" strokeWidth="3" />
          <rect x="0" y={doorStart} width={wallThick + 18} height={doorEnd - doorStart} fill="url(#corridorGlow)" />
        </>
      ) : (
        <rect x="0" y="0" width={wallThick} height="600" fill="url(#stoneWallLeft)" stroke="#0d1418" strokeWidth="3" />
      )}

      {/* RIGHT WALL */}
      {exits.right ? (
        <>
          <rect x={600 - wallThick} y="0" width={wallThick} height={doorStart} fill="url(#stoneWallRight)" stroke="#0d1418" strokeWidth="3" />
          <rect x={600 - wallThick} y={doorEnd} width={wallThick} height={600 - doorEnd} fill="url(#stoneWallRight)" stroke="#0d1418" strokeWidth="3" />
          <rect x={600 - wallThick - 18} y={doorStart} width={wallThick + 18} height={doorEnd - doorStart} fill="url(#corridorGlow)" />
        </>
      ) : (
        <rect x={600 - wallThick} y="0" width={wallThick} height="600" fill="url(#stoneWallRight)" stroke="#0d1418" strokeWidth="3" />
      )}

      {/* Stone Block Seam Lines */}
      <g stroke="#0e161b" strokeWidth="2.2" opacity="0.55">
        <line x1="120" y1="0" x2="120" y2={wallThick} />
        <line x1="480" y1="0" x2="480" y2={wallThick} />
        <line x1="120" y1={600 - wallThick} x2="120" y2="600" />
        <line x1="480" y1={600 - wallThick} x2="480" y2="600" />
        <line x1="0" y1="120" x2={wallThick} y2="120" />
        <line x1="0" y1="480" x2={wallThick} y2="480" />
        <line x1={600 - wallThick} y1="120" x2="600" y2="120" />
        <line x1={600 - wallThick} y1="480" x2="600" y2="480" />
      </g>
    </svg>
  );
};

export const RoomCard: React.FC<Props> = ({ data, art }) => {
  return (
    <div
      className="relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{
        width: 600,
        height: 600,
        backgroundColor: art.bgColor || '#8c9da8',
      }}
    >
      {/* 1. Stone Floor Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, #b8c6cf 0%, #8699a6 62%, #556775 100%)',
          zIndex: 0,
        }}
      />

      {/* 2. Uploaded Room Artwork Layer (sits behind stone walls and all icons!) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pb-20 opacity-20">
            <div className="text-center text-slate-900">
              <div className="text-7xl mb-2">🏰</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DA SALA</div>
            </div>
          </div>
        }
      />

      {/* 3. Dynamic 4-Sided Dungeon Stone Walls & Glowing Exits */}
      <DungeonWallsOverlay exits={data.exits} />

      {/* 4. Top-Left Room Deck Arch Badge + Optional Room Name */}
      <div
        className="absolute top-[16px] left-[16px] flex items-center gap-2.5"
        style={{ zIndex: 18 }}
      >
        <CardGlyph glyph="room_arch" size={56} />
        {data.showName && data.name && (
          <div className="ted-title text-[32px] leading-none">{data.name}</div>
        )}
      </div>

      {/* Optional Altar Marker Seal in Top-Right */}
      {data.hasAltar && (
        <div className="absolute top-[74px] right-[74px]" style={{ zIndex: 16 }}>
          <CardGlyph glyph="altar_seal" size={68} />
        </div>
      )}

      {/* 5A. ACTION / SEARCH ROOM LAYOUT (like Armory, Well, Library) */}
      {data.roomKind === 'action' && (
        <div
          className="absolute inset-x-[40px] bottom-[44px] flex flex-col items-center gap-4"
          style={{ zIndex: 18 }}
        >
          <SkillCheckBar
            actionIconId={data.actionIcon}
            skill={data.actionSkill}
            targetNumber={data.actionTarget}
            scale={1.25}
          />
          <div className="w-full flex items-center justify-between gap-4 px-2">
            <div
              className={`flex items-center gap-2 ${
                data.actionHasFailure ? '' : 'mx-auto'
              }`}
            >
              <CardGlyph glyph="check_green" size={44} />
              <div className="ted-bevel-frame ted-grey-box h-[74px] px-4 flex items-center">
                <TokenStrip tokens={data.actionSuccess} iconSize={42} textSize={36} gap={6} />
              </div>
            </div>

            {data.actionHasFailure && (
              <div className="flex items-center gap-2">
                <CardGlyph glyph="cross_red" size={40} />
                <div className="ted-bevel-frame ted-grey-box h-[74px] px-4 flex items-center">
                  <TokenStrip tokens={data.actionFailure} iconSize={42} textSize={36} gap={4} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5B. TRAP + DISARM ROOM LAYOUT (like Buzzsaw, Spike Pit) */}
      {data.roomKind === 'trap' && (
        <div
          className="absolute inset-x-[28px] bottom-[44px] flex items-end justify-between gap-2"
          style={{ zIndex: 18 }}
        >
          {/* Left Side: Trap Evasion Trigger + Failure Damage */}
          <div className="flex flex-col items-center gap-3">
            <SkillCheckBar
              actionIconId="dungeon_trap"
              skill={data.trapSkill}
              targetNumber={data.trapTarget}
              scale={1.08}
            />
            <div className="flex items-center gap-2">
              <CardGlyph glyph="cross_red" size={38} />
              <div className="ted-bevel-frame ted-red-box h-[68px] px-4 flex items-center">
                <TokenStrip tokens={data.trapFailure} iconSize={38} textSize={36} gap={4} />
              </div>
            </div>
          </div>

          {/* Right Side: Disarm Trap + Success Reward */}
          <div className="flex flex-col items-center gap-3">
            <SkillCheckBar
              actionIconId="action_disarm"
              skill={data.disarmSkill}
              targetNumber={data.disarmTarget}
              scale={1.08}
            />
            <div className="flex items-center gap-2">
              <CardGlyph glyph="check_green" size={40} />
              <div className="ted-bevel-frame ted-grey-box h-[68px] px-4 flex items-center">
                <TokenStrip tokens={data.disarmReward} iconSize={36} textSize={32} gap={4} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5C. ENCOUNTER ROOM LAYOUT (Goblin / Minion Encounter) */}
      {data.roomKind === 'encounter' && (
        <div
          className="absolute inset-x-[40px] bottom-[68px] flex flex-col items-center gap-5"
          style={{ zIndex: 18 }}
        >
          {/* Large Encounter Triangle Emblem */}
          <div className="flex items-center justify-center gap-3">
            <span className="ted-num-white text-[66px] leading-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]">
              +
            </span>
            <div className="relative flex items-center justify-center">
              <svg width="210" height="190" viewBox="0 0 210 190" className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.85)]">
                <polygon
                  points="105,8 200,178 10,178"
                  fill="#1f313e"
                  stroke="#0b1217"
                  strokeWidth="7"
                  strokeLinejoin="round"
                />
                <polygon
                  points="105,22 186,168 24,168"
                  fill="none"
                  stroke="#5d7b8f"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="absolute mt-9">
                {data.encounterEnemy === 'goblin' ? (
                  <CardGlyph glyph="goblin_head" size={116} />
                ) : (
                  <img
                    src={ICON_MAP['dungeon_skull'].src}
                    alt="Minion"
                    className="w-[104px] h-[104px] object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.85)]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* On-Reveal Trigger Strip: [Reveal Room] : [Same Room] > [-1 / -2 Heart] */}
          <div className="flex items-center gap-3">
            <img
              src={ICON_MAP['dungeon_reveal_room'].src}
              alt="On Reveal"
              className="h-[64px] object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.85)]"
            />
            <span className="ted-num-white text-[44px] leading-none">:</span>
            <SplitChevronBar
              leftTokens={[{ id: 'enc_sr', kind: 'icon', value: 'range_same_room' }]}
              rightTokens={data.encounterReveal}
              leftTone="grey"
              rightTone="red"
              height={76}
              iconSize={46}
              textSize={44}
              frame="wood"
            />
          </div>
        </div>
      )}
    </div>
  );
};
