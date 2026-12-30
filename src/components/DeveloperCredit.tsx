import React from 'react';

interface DeveloperCreditProps {
  variant?: 'bar' | 'floating';
  className?: string;
}

export const DeveloperCredit: React.FC<DeveloperCreditProps> = ({
  variant = 'bar',
  className = '',
}) => {
  const isBar = variant === 'bar';

  return (
    <div
      className={`w-full select-none pointer-events-none flex items-center justify-center ${
        isBar
          ? 'bg-gradient-to-r from-[#032613] via-[#074d26] to-[#032613] border-t border-[#e0bc56]/60 px-2 pt-[4px] pb-[max(0.28rem,env(safe-area-inset-bottom))] shadow-[inset_0_1px_0_rgba(255,244,196,0.18)]'
          : 'px-2 pt-2.5'
      } ${className}`}
    >
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 max-w-full whitespace-nowrap">
        <span
          aria-hidden="true"
          className="h-px w-3 sm:w-7 shrink-0 bg-gradient-to-r from-transparent to-[#ecc968]/75"
        />
        <p className="flex items-baseline gap-1 leading-none tracking-tight">
          <span className="font-display text-[7px] sm:text-[8px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-emerald-100/85">
            Pengembang
          </span>
          <span className="font-regal text-[8px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-[#fce283] drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
            TIM MEDIA ANSOR RAWALUMBU
          </span>
        </p>
        <span
          aria-hidden="true"
          className="h-px w-3 sm:w-7 shrink-0 bg-gradient-to-l from-transparent to-[#ecc968]/75"
        />
      </div>
    </div>
  );
};
