import React from 'react';

export const AtmosphericScrims: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle top ambient vignette */}
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[80vw] max-w-[1200px] h-[500px] rounded-full bg-gradient-to-b from-[#1c1a17]/25 to-transparent blur-[120px]" />
      
      {/* Subtle bottom depth vignette */}
      <div className="absolute -bottom-[20%] right-[-10%] w-[60vw] max-w-[800px] h-[500px] rounded-full bg-gradient-to-t from-[#141414]/40 to-transparent blur-[140px]" />
    </div>
  );
};
