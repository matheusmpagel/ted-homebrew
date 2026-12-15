import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Props {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const AccordionSection: React.FC<Props> = ({
  title,
  subtitle,
  icon,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="guild-parchment relative rounded-lg overflow-hidden">
      {/* Subtle brass tack studs in top corners */}
      <span className="brass-pin absolute top-1.5 left-1.5 sm:top-2 sm:left-2 pointer-events-none opacity-85" />
      <span className="brass-pin absolute top-1.5 right-1.5 sm:top-2 sm:right-2 pointer-events-none opacity-85" />

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 sm:py-3 text-left hover:bg-[#8a5d29]/10 active:bg-[#8a5d29]/15 transition-colors cursor-pointer touch-manipulation"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {icon && (
            <span className="w-7 h-7 rounded-md bg-[#3c2312] text-[#e8be6a] border border-[#8a6029] flex items-center justify-center shrink-0 shadow-sm">
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <div className="font-fantasy text-sm font-bold text-[#2b170a] tracking-wide leading-snug">
              {title}
            </div>
            {subtitle && (
              <div className="text-xs italic text-[#5c3c1e] line-clamp-2 sm:truncate">
                {subtitle}
              </div>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#5c3a1b] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-3.5 sm:px-5 pb-4 pt-3 border-t border-[#9c7444]/60 space-y-3.5 bg-[#f4e7cb]/45">
          {children}
        </div>
      )}
    </div>
  );
};
