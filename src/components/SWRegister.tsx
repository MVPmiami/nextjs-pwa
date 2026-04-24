'use client';

import { useEffect } from 'react';

export function SWRegister() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      // next-pwa внедряет window.workbox при register: true
      const wb = (window as any).workbox;
      if (wb) {
        wb.register()
          .then((registration: any) => {
            console.log('SW registered via workbox: ', registration);
          })
          .catch((error: any) => {
            console.log('SW registration failed: ', error);
          });
      } else {
        // Fallback: прямая регистрация
        navigator.serviceWorker
          .register('/sw.js', { scope: '/' })
          .then((registration) => {
            console.log('SW registered directly: ', registration);
          })
          .catch((error) => {
            console.log('SW registration failed: ', error);
          });
      }
    }
  }, []);

  return null;
}
