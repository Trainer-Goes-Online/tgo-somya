/**
 * Who the buyer is booking, above the order summary. Every claim is from
 * funnel-copy/01-landing-vsl.md, through COACH in lib/offer.ts.
 */

import { COACH } from '@/lib/offer';
import { asset } from '@/app/_landing/asset-version';

export function CoachCard() {
  return (
    <section className="coach" aria-label="Your consultation is with">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="coach-img" src={asset(COACH.photo)} alt={COACH.name} width={300} height={500} />
      <div className="coach-body">
        <p className="coach-eyebrow">Your consultation is with</p>
        <h2 className="coach-name">{COACH.name}</h2>
        <p className="coach-role">{COACH.role}<br />{COACH.experience}<br />{COACH.audience}</p>
        <p className="coach-bio">
          Guided <strong>1,000+ women</strong> with <strong>PCOD</strong>,{' '}
          <strong>insulin resistance</strong> and <strong>hormonal concerns</strong>, across India,
          USA, UK, Australia &amp; Europe.
        </p>
      </div>
    </section>
  );
}
