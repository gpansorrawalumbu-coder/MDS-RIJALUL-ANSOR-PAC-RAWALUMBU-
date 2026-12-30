import React from 'react';

const APP_LOGO_SRC = '/assets/aistudio/file_000000004ed481faaef80123a23bb321_ede7dd7f.png';

interface MdsEmblemProps {
  size?: number;
  className?: string;
  withGlow?: boolean;
}

export const MdsEmblem: React.FC<MdsEmblemProps> = ({
  size = 80,
  className = '',
  withGlow = false,
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
      }}
    >
      <img
        src={APP_LOGO_SRC}
        alt="Logo Resmi Majelis Dzikir Dan Sholawat Rijalul Ansor PAC Rawalumbu"
        className="w-full h-full object-contain transition-transform duration-200"
        style={{
          filter: withGlow
            ? 'drop-shadow(0 8px 20px rgba(9, 83, 46, 0.45)) drop-shadow(0 2px 8px rgba(212, 175, 55, 0.4))'
            : 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.22))',
        }}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

