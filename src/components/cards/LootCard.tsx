import React from 'react';
import { ArtConfig, EquipmentSlot, LegendarySetType, LootCardData } from '../../types/cards';
import { ICON_MAP } from '../../data/icons';
import {
  CardArtworkLayer,
  NotchedCardBorder,
  TokenStrip,
} from './CardPrimitives';

interface Props {
  data: LootCardData;
  art: ArtConfig;
}

const SLOT_ICON_ID: Record<EquipmentSlot, string> = {
  hand: 'equip_hand',
  garb: 'equip_garb',
  trinket: 'equip_trinket',
};

const SET_ICON_ID: Record<LegendarySetType, string> = {
  bear: 'set_bear',
  lion: 'set_lion',
  panther: 'set_panther',
  phoenix: 'set_phoenix',
};

export const LootCard: React.FC<Props> = ({ data, art }) => {
  const slotDef = ICON_MAP[SLOT_ICON_ID[data.slot]];
  const primaryActionDef = ICON_MAP[data.primaryActionIcon] ?? ICON_MAP['action_melee'];
  const secondaryTriggerDef = ICON_MAP[data.secondaryTriggerIcon] ?? ICON_MAP['action_missile'];
  const setTriggerDef = ICON_MAP[data.setTriggerIcon] ?? ICON_MAP['action_melee'];
  const setAnimalDef = ICON_MAP[SET_ICON_ID[data.setAnimal]];

  return (
    <div
      className="ted-parchment relative overflow-hidden select-none rounded-[18px] shadow-2xl"
      style={{ width: 600, height: 600 }}
    >
      {/* 1. Uploaded Item Artwork (behind border, text, and icons!) */}
      <CardArtworkLayer
        art={art}
        defaultFallback={
          <div className="w-full h-full flex items-center justify-center pb-10 opacity-20">
            <div className="text-center text-[#3a2a18]">
              <div className="text-7xl mb-2">🛡️</div>
              <div className="ted-title text-2xl tracking-widest">ARTE DO SAQUE</div>
            </div>
          </div>
        }
      />

      {/* 2. Ornate Concave-Corner Thin Black Inner Border */}
      <NotchedCardBorder inset={24} />

      {/* 3. Top-Left Slot Icon + Item Name */}
      <div
        className="absolute top-[44px] left-[50px] right-[48px] flex items-start gap-3.5"
        style={{ zIndex: 18 }}
      >
        {slotDef && (
          <img
            src={slotDef.src}
            alt={slotDef.label}
            className="h-[82px] w-auto object-contain shrink-0 drop-shadow-[0_3px_4px_rgba(0,0,0,0.65)]"
          />
        )}
        <div className="ted-title text-[52px] leading-[0.95] pt-1 break-words">
          {data.name || 'LOOT ITEM'}
        </div>
      </div>

      {/* 4. Middle-Right / Lower-Right Ability Bars */}
      <div
        className="absolute right-[48px] flex flex-col items-end gap-4"
        style={{
          bottom: data.isLegendary ? 132 : 66,
          zIndex: 18,
        }}
      >
        {/* Primary Ability Row */}
        {data.primaryMode === 'action' ? (
          <div className="relative flex items-center">
            {primaryActionDef && (
              <img
                src={primaryActionDef.src}
                alt={primaryActionDef.label}
                className="relative z-20 h-[94px] object-contain -mr-4 drop-shadow-[0_4px_5px_rgba(0,0,0,0.8)]"
              />
            )}
            <div className="ted-bevel-frame ted-grey-box h-[74px] pl-8 pr-5 flex items-center">
              <TokenStrip tokens={data.primaryTokens} iconSize={46} textSize={38} gap={8} />
            </div>
          </div>
        ) : (
          <div className="ted-bevel-frame ted-grey-box h-[74px] px-5 flex items-center">
            <TokenStrip tokens={data.primaryTokens} iconSize={46} textSize={38} gap={8} />
          </div>
        )}

        {/* Secondary Ability / Passive Row */}
        {data.hasSecondary && (
          <div className="flex items-center gap-2.5">
            {data.secondaryMode === 'trigger' && secondaryTriggerDef && (
              <>
                <img
                  src={secondaryTriggerDef.src}
                  alt={secondaryTriggerDef.label}
                  className="h-[78px] object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.8)]"
                />
                <span className="ted-num-white text-[42px] leading-none">:</span>
              </>
            )}
            <div className="ted-bevel-frame ted-grey-box h-[74px] px-5 flex items-center">
              <TokenStrip tokens={data.secondaryTokens} iconSize={46} textSize={38} gap={8} />
            </div>
          </div>
        )}
      </div>

      {/* 5. Optional Legendary Set Leather Footer Bar */}
      {data.isLegendary && (
        <div
          className="absolute bottom-0 inset-x-0 h-[112px] border-t-[3px] border-[#261408] flex items-center justify-between px-[44px]"
          style={{
            background:
              'linear-gradient(180deg, #694121 0%, #523015 55%, #3d220e 100%)',
            boxShadow: 'inset 0 2px 4px rgba(255,215,165,0.2)',
            zIndex: 17,
          }}
        >
          {/* Left Golden-Bronze Set Animal Banner (official cropped shield) */}
          <div className="relative -mt-[34px] shrink-0">
            {setAnimalDef && (
              <img
                src={setAnimalDef.src}
                alt={data.setAnimal}
                className="h-[112px] w-auto object-contain drop-shadow-[0_4px_7px_rgba(0,0,0,0.85)]"
              />
            )}
          </div>

          {/* Right: [Trigger Action] : [2pcs] [3pcs] [4pcs] */}
          <div className="flex items-center gap-2.5 pb-1">
            {setTriggerDef && (
              <img
                src={setTriggerDef.src}
                alt={setTriggerDef.label}
                className="h-[62px] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
              />
            )}
            <span className="ted-num-white text-[34px] leading-none">:</span>

            {(
              [
                [2, data.setBonus2],
                [3, data.setBonus3],
                [4, data.setBonus4],
              ] as const
            ).map(([dots, tokens]) => (
              <div
                key={dots}
                className="flex flex-col border-[2.5px] border-[#96653c] bg-[#dedcd6] shadow-[0_2px_4px_rgba(0,0,0,0.7)] overflow-hidden min-w-[76px]"
              >
                {/* Brown top header with white pips */}
                <div className="bg-[#7b4622] h-[16px] flex items-center justify-center gap-1 px-1">
                  {Array.from({ length: dots }).map((_, i) => (
                    <span
                      key={i}
                      className="w-[6px] h-[6px] rounded-full bg-[#f2e8d8] inline-block"
                    />
                  ))}
                </div>
                <div className="h-[46px] px-2 flex items-center justify-center">
                  <TokenStrip tokens={tokens} iconSize={28} textSize={24} gap={3} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
