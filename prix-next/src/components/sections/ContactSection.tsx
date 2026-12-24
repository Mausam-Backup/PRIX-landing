'use client';

import { CONTACT_MARKUP } from '@/data/markup/contact';

/**
 * Contact & feedback section (#contact) with animated flying paper airplane SVG scene.
 * Interactions & scroll animation powered by controllers/main.js & passages.js.
 */
export function ContactSection() {
  return (
    <div
      style={{ display: 'contents' }}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: CONTACT_MARKUP }}
    />
  );
}
