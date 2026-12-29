'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

function AnimatedShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex-1 flex flex-col">{children}</div>}>
      <AnimatedShell>{children}</AnimatedShell>
    </Suspense>
  );
}
