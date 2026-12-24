'use client';

import { useState } from 'react';

interface TestimonialItem {
  id: string;
  idx: string;
  tag: string;
  location: string;
  team: string;
  quoteBefore: string;
  quoteCode?: string;
  quoteMid?: string;
  quoteCode2?: string;
  quoteAfter: string;
  author: string;
  role: string;
  contextRef: string;
  image: string;
  alt: string;
}

const ITEMS: TestimonialItem[] = [
  {
    id: 'impact',
    idx: '01',
    tag: 'Impact Map',
    location: 'Bengaluru',
    team: 'Payments',
    quoteBefore: 'Seeing ',
    quoteCode: 'cart.js',
    quoteMid: ' trace straight into ',
    quoteCode2: 'receipt.js',
    quoteAfter:
      ' made a one-line fallback bug obvious before we even ran the checkout suite.',
    author: 'Rohan M.',
    role: 'Backend Engineer · Sample note',
    contextRef: 'PR #284 · cart.js',
    image: '/assets/images/testimonial-1.jpg',
    alt: 'Editorial studio portrait of a backend engineer wearing thin glasses and a charcoal crewneck',
  },
  {
    id: 'rules',
    idx: '02',
    tag: 'Rule Engine',
    location: 'Berlin',
    team: 'Platform',
    quoteBefore: 'Keeping ',
    quoteCode: 'clean-architecture.md',
    quoteAfter:
      ' beside the workflow meant reviewers stopped repeating the same boundary comment on every pull request.',
    author: 'Anika S.',
    role: 'Staff Platform Engineer · Sample note',
    contextRef: 'clean-architecture.md',
    image: '/assets/images/testimonial-2.jpg',
    alt: 'Editorial studio portrait of a platform architect wearing a black turtleneck',
  },
  {
    id: 'checks',
    idx: '03',
    tag: 'Syntax Check',
    location: 'Remote',
    team: 'Open Source',
    quoteBefore: 'Running ',
    quoteCode: 'node --check',
    quoteAfter:
      ' on suggested patches caught a stray bracket before I hit commit — quietly useful, never noisy.',
    author: 'David K.',
    role: 'OSS Maintainer · Sample note',
    contextRef: 'PRIX · suggestion check',
    image: '/assets/images/testimonial-3.jpg',
    alt: 'Editorial studio portrait of an open-source maintainer in a slate-olive overshirt',
  },
];

/**
 * Editorial 3-panel spotlight testimonial strip placed right below #explorer ("Follow the charge.").
 * Combines monochrome collapsed rails with a crisp lime-pill active editorial quote card.
 */
export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = ITEMS.length;

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section id="testimonials" className="testimonials" aria-labelledby="tm-heading">
      <div className="wrap">
        <div className="tm-top">
          <div className="tm-heading-group">
            <span className="tm-eyebrow">
              <span className="tm-slash" aria-hidden="true">//</span>
              Field notes · Preview
            </span>
            <h2 id="tm-heading" className="tm-heading">
              What engineers <em>notice first.</em>
            </h2>
            <p className="tm-sub">
              Illustrative review notes showing how PRIX traces changes, enforces repo rules, and checks patches.
            </p>
          </div>

          <div className="tm-controls" role="group" aria-label="Testimonial navigation">
            <span className="tm-counter" aria-live="polite">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button type="button" className="tm-arrow" onClick={prev} aria-label="Previous note">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5m6-6-6 6 6 6" />
              </svg>
            </button>
            <button type="button" className="tm-arrow" onClick={next} aria-label="Next note">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="tm-strip" role="region" aria-label="Developer review notes">
          {ITEMS.map((item, i) => {
            const active = i === activeIdx;
            return (
              <div
                key={item.id}
                className={`tm-card${active ? ' is-active' : ''}`}
                role={active ? 'article' : 'button'}
                tabIndex={active ? -1 : 0}
                aria-expanded={active}
                aria-label={active ? undefined : `Show note from ${item.author}`}
                onClick={() => {
                  if (!active) setActiveIdx(i);
                }}
                onKeyDown={(e) => {
                  if (!active && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setActiveIdx(i);
                  }
                }}
              >
                <div className="tm-media">
                  <img
                    className="tm-portrait"
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="tm-rail-idx" aria-hidden="true">
                    {item.idx}
                  </span>
                </div>

                <div className="tm-body">
                  <div className="tm-tags">
                    <span className="tm-pill-accent">{item.tag}</span>
                    <span className="tm-pill-meta">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
                        <circle cx="12" cy="11" r="2.2" />
                      </svg>
                      {item.location} · {item.team}
                    </span>
                  </div>

                  <blockquote className="tm-quote">
                    &ldquo;{item.quoteBefore}
                    {item.quoteCode && <code>{item.quoteCode}</code>}
                    {item.quoteMid}
                    {item.quoteCode2 && <code>{item.quoteCode2}</code>}
                    {item.quoteAfter}&rdquo;
                  </blockquote>

                  <div className="tm-footer-row">
                    <div className="tm-author">
                      <strong>{item.author}</strong>
                      <span>{item.role}</span>
                    </div>
                    <span className="tm-context-ref">{item.contextRef}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="tm-note-bar">
          <p className="tm-note">
            Sample layout preview — illustrative quotes reflecting real PRIX workflow steps.
          </p>
          <div className="tm-dots" role="tablist" aria-label="Choose note">
            {ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === activeIdx}
                aria-label={`Note ${item.idx}`}
                className={`tm-dot${i === activeIdx ? ' is-active' : ''}`}
                onClick={() => setActiveIdx(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
