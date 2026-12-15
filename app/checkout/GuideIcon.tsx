/** One glyph per guide in the order bump. Deep-rose line, brand / gold accent. */

import type { ReactNode } from 'react';

import type { BumpIcon } from '@/lib/offer';

const ACCENT = { stroke: 'var(--brand)' };
const FILL = { fill: 'var(--gold)', fillOpacity: 0.4 };

const GLYPHS: Record<BumpIcon, ReactNode> = {
  /* Bowl with leaves: everyday foods */
  bowl: (
    <>
      <path d="M3.5 12h17a8.5 8.5 0 0 1-5 7.7V21h-7v-1.3a8.5 8.5 0 0 1-5-7.7z" style={FILL} />
      <path d="M12 12c0-4 2-7 6-7.5.4 3.8-1.200 6.500-4 7.500" style={ACCENT} />
      <path d="M12 12c-.2-3-2-5-5.500-5.300-.1 2.400.8 4.300 2.700 5.300" style={ACCENT} />
    </>
  ),
  /* Steaming pot: recipes */
  pot: (
    <>
      <path d="M5 11h14v5.5a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 16.5z" style={FILL} />
      <path d="M3 11h18M5 14H3.2M19 14h1.8" />
      <path d="M9 8c-1-1.2 1-2.3 0-3.8M14.5 8c-1-1.2 1-2.3 0-3.8" style={ACCENT} />
    </>
  ),
  /* Glass with straw: drinks */
  drink: (
    <>
      <path d="M6.6 12h10.8l-.9 7.2a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z" style={FILL} stroke="none" />
      <path d="M6 7.5h12l-1.5 11.7a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z" />
      <path d="M12 7.5l1.2-4.5H16M6.7 12h10.6" style={ACCENT} />
    </>
  ),
  /* Fork and knife: eating out */
  cutlery: (
    <>
      <path d="M17.5 13.5V3c-2.6 1.2-4 4-4 7.5v3z" style={FILL} />
      <path d="M17.5 13.5V21" />
      <path d="M5 3v5a2.5 2.5 0 0 0 5 0V3M7.5 3v18" style={ACCENT} />
    </>
  ),
};

export function GuideIcon({ name }: { name: BumpIcon }) {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {GLYPHS[name]}
    </svg>
  );
}
