import React from 'react';
import mdsEmblemImg from '../assets/images/mds_emblem_1788998681592.jpg';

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
      className={`relative rounded-full flex items-center justify-center select-none ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: withGlow
          ? '0 10px 25px -3px rgba(14, 104, 59, 0.45), 0 4px 10px -2px rgba(212, 175, 55, 0.35)'
          : '0 4px 14px rgba(0, 0, 0, 0.18)',
      }}
    >
      {/* Outer Metallic Gold Trim Ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 p-[2.5px] shadow-sm">
        {/* Inner Emerald Ring */}
        <div className="w-full h-full rounded-full bg-[#09532e] p-[2px] flex items-center justify-center overflow-hidden">
          {/* Inner Golden Hairline */}
          <div className="w-full h-full rounded-full bg-gradient-to-b from-yellow-200 to-amber-500 p-[1.5px] flex items-center justify-center">
            {/* White Background with Image Emblem */}
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden relative">
              <img
                src={mdsEmblemImg}
                alt="Logo Majelis Dzikir Dan Sholawat Rijalul Ansor PAC Rawalumbu"
                className="w-full h-full object-cover scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
