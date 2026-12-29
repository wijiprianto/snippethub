'use client';

import React, { useEffect, useState } from 'react';

export function PetToggleButton() {
  const [petOn, setPetOn] = useState(true);

  useEffect(() => {
    const onSync = (e: Event) => {
      const ce = e as CustomEvent<{ visible?: boolean }>;
      if (typeof ce.detail?.visible === 'boolean') {
        setPetOn(ce.detail.visible);
      }
    };
    window.addEventListener('snippethub:pet-visibility', onSync);
    return () => window.removeEventListener('snippethub:pet-visibility', onSync);
  }, []);

  const handleToggle = () => {
    const next = !petOn;
    setPetOn(next);
    window.dispatchEvent(new CustomEvent('snippethub:pet-toggle', { detail: { visible: next } }));
  };

  return (
    <button
      type="button"
      data-mascot-ui="true"
      onClick={handleToggle}
      title={petOn ? 'Matikan 3D Pet' : 'Nyalakan 3D Pet'}
      className="h-7 px-2.5 rounded-full bg-white/90 hover:bg-white border border-zinc-200 text-[11px] font-medium text-zinc-600 hover:text-zinc-950 inline-flex items-center gap-1.5 cursor-pointer"
    >
      <span
        className={
          petOn
            ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse'
            : 'w-2 h-2 rounded-full bg-zinc-300'
        }
      />
      <span>{petOn ? 'Pet: On' : 'Pet: Off'}</span>
    </button>
  );
}
