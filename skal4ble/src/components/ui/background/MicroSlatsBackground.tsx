'use client';

import React, { useEffect, useState } from 'react';
import MicroSlats from '../../ReactBits/MicroSlats';

export default function MicroSlatsBackground({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-dvh w-full bg-[#000000] text-white overflow-x-clip isolate">
      {/* Camada do Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {mounted && <MicroSlats className="w-full h-full" />}
      </div>

      {/* Conteúdo sobreposto */}
      <div className="relative z-10 min-h-dvh w-full">
        {children}
      </div>
    </div>
  );
}