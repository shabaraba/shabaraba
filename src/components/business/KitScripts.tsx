'use client';

import { useEffect } from 'react';

const scripts = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js'];

export function KitScripts() {
  useEffect(() => {
    scripts
      .filter((src) => !document.querySelector(`script[src="${src}"]`))
      .forEach((src) => {
        const script = document.createElement('script');
        script.type = 'module';
        script.src = src;
        document.body.appendChild(script);
      });
  }, []);

  return null;
}
