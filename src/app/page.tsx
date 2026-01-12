'use client';

import React from 'react';
import { BrandProvider } from '@/hooks/useBrand';
import { ControlsPanel } from '@/components/controls/ControlsPanel';
import { PreviewPanel } from '@/components/preview/PreviewPanel';

export default function Home() {
  return (
    <BrandProvider>
      <main className="flex h-screen w-screen overflow-hidden bg-white">
        {/* Left Panel - Controls */}
        <aside className="w-[400px] flex-shrink-0 relative z-20">
          <ControlsPanel />
        </aside>

        {/* Right Panel - Preview */}
        <section className="flex-1 relative z-10">
          <PreviewPanel />
        </section>
      </main>

      {/* Font Loader - Injects Google Fonts */}
      <FontLoader />
    </BrandProvider>
  );
}

// Helper to inject fonts dynamically
import { useBrand } from '@/hooks/useBrand';

const FontLoader = () => {
  const { brand } = useBrand();

  React.useEffect(() => {
    const linkId = 'dynamic-font-loader';
    let link = document.getElementById(linkId) as HTMLLinkElement;

    if (!link) {
      link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }

    // Construct Google Fonts URL
    // e.g. https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:wght@400;700&display=swap
    const fonts = [brand.fonts.heading, brand.fonts.body];
    const uniqueFonts = Array.from(new Set(fonts));

    if (uniqueFonts.length > 0) {
      const fontQuery = uniqueFonts.map(font => `family=${font.replace(/\s+/g, '+')}:wght@400;500;600;700`).join('&');
      link.href = `https://fonts.googleapis.com/css2?${fontQuery}&display=swap`;
    }

  }, [brand.fonts]);

  return null;
};
