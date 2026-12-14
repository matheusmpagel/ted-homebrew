import React from 'react';
import { ArtConfig, SpellCardData } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  CardGlyph,
  NotchedCardBorder,
  SkillCheckBar,
  SplitChevronBar,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: SpellCardData;
  art: ArtConfig;
}

export const SpellCard: React.FC<Props> = ({ data, art }) => {
  const spellIcon = ICON_MAP['equip_spell'];

  return (
    <div
      className="ted-spell-bg relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{ width: 600, height: 600 }}
    >
      {/* 1. Uploaded Spell Artwork (behind border, text, and icons) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pb-14 opacity-20">
            <div className="text-center text-sky-950">
              <div className="text-7xl mb-2">✨</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DA MAGIA</div>
            </div>
          </div>
        }
      />

      {/* 2. Ornate Concave-Corner Thin Black Inner Border */}
      <NotchedCardBorder inset={24} />

      {/* 3. Top-Left Spell 3-Star Icon + Spell Name */}
      <div
        className="absolute top-[42px] left-[50px] right-[48px] flex items-start gap-3"
        style={{ zIndex: 18 }}
      >
        {spellIcon && (
          <img
            src={spellIcon.src}
            alt="Spell"
            className="h-[74px] w-auto object-contain shrink-0 drop-shadow-[0_3px_4px_rgba(0,0,0,0.65)]"
          />
        )}
        <div className="ted-title text-[52px] leading-[0.95] pt-1.5 break-words">
          {data.name || 'SPELL NAME'}
        </div>
      </div>

      {/* 4. Middle-Right: Cast a Spell Skill Check Bar */}
      <div
        className="absolute right-[48px] bottom-[158px]"
        style={{ zIndex: 18 }}
      >
        <SkillCheckBar
          actionIconId="action_cast_spell"
          skill={data.skill}
          targetNumber={data.targetNumber}
          rangeTokens={data.rangeTokens}
          scale={1.32}
        />
      </div>

      {/* 5. Bottom: Success (Check + Focus Cost -> Effect) & Optional Failure (Cross + Penalty) */}
      <div
        className="absolute left-[46px] right-[46px] bottom-[56px] flex items-center justify-between gap-3"
        style={{ zIndex: 18 }}
      >
        {/* Success Group */}
        <div
          className={`flex items-center gap-2.5 ${
            data.hasFailure ? '' : 'ml-auto'
          }`}
        >
          <CardGlyph glyph="check_green" size={44} />
          {data.focusCost > 0 ? (
            <SplitChevronBar
              leftTokens={[
                { id: 'fc1', kind: 'text', value: `-${data.focusCost}`, style: 'white' },
                { id: 'fc2', kind: 'glyph', value: 'hollow_bolt' },
              ]}
              rightTokens={data.successEffect}
              leftTone="olive"
              rightTone={data.successTone === 'damage' ? 'red' : 'grey'}
              height={74}
              iconSize={40}
              textSize={38}
            />
          ) : (
            <div
              className={`ted-bevel-frame ${
                data.successTone === 'damage' ? 'ted-red-box' : 'ted-grey-box'
              } h-[74px] px-5 flex items-center`}
            >
              <TokenStrip tokens={data.successEffect} iconSize={40} textSize={38} gap={6} />
            </div>
          )}
        </div>

        {/* Optional Failure Group */}
        {data.hasFailure && (
          <div className="flex items-center gap-2">
            <CardGlyph glyph="cross_red" size={40} />
            <div
              className={`ted-bevel-frame ${
                data.failureTone === 'damage' ? 'ted-red-box' : 'ted-grey-box'
              } h-[74px] px-4 flex items-center`}
            >
              <TokenStrip tokens={data.failureEffect} iconSize={40} textSize={38} gap={4} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
