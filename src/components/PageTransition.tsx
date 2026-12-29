'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

function AnimatedShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loadingBar, setLoadingBar] = useState(false);

  useEffect(() => {
    setLoadingBar(true);
    const t = setTimeout(() => setLoadingBar(false), 450);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <AnimatePresence>
        {loadingBar && (
          <motion.div
            key={`bar-${pathname}`}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500 z-50 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
          />
        )}
      </AnimatePresence>

      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.42,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="flex-1 flex flex-col"
      >
        {children}
      </motion.div>
    </>
  );
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex-1 flex flex-col">{children}</div>}>
      <AnimatedShell>{children}</AnimatedShell>
    </Suspense>
  );
}
