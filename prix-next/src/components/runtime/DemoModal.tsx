'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

function fmtTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function ShowreelRing({ idSuffix }: { idSuffix: string }) {
  return (
    <svg className="reel-ring" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path
          id={`reel-circle-${idSuffix}`}
          d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0"
        />
      </defs>
      <text>
        <textPath href={`#reel-circle-${idSuffix}`} startOffset="0%">
          play showreel • watch demo •&nbsp;
        </textPath>
      </text>
    </svg>
  );
}

/**
 * Interactive floating PRIX demo video player:
 * - Intercepts clicks on Hero #demo ("Watch demo") and renders a sleek rotating floating showreel button.
 * - Auto-selects 16:9 desktop or 9:16 mobile MP4 (faststart, preload="none").
 * - Smooth 60fps pointer dragging on desktop, PiP minimize toggle, full custom playback controls, Escape to close.
 */
export function DemoModal() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [pip, setPip] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const winRef = useRef<HTMLDivElement | null>(null);
  const dragStart = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  // Sync device orientation so desktop gets 16:9 and mobile gets 9:16
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const openDemo = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setPip(false);
    setCurrent(0);
    setOpen(true);
    window.setTimeout(() => {
      const v = videoRef.current;
      if (v) {
        v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }, 60);
  }, []);

  const closeDemo = useCallback(() => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    setPlaying(false);
    setPip(false);
    setOffset({ x: 0, y: 0 });
    setOpen(false);
  }, []);

  // Intercept every click on #demo ("Watch demo ▸") anywhere on the page
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('#demo, [data-watch-demo]');
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      openDemo();
    };
    document.addEventListener('click', onDocClick, true);
    return () => document.removeEventListener('click', onDocClick, true);
  }, [openDemo]);

  // Keyboard shortcuts: Escape closes, Space toggles play/pause while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDemo();
      } else if (e.key === ' ' && !(e.target as HTMLElement)?.closest('input,button,textarea')) {
        e.preventDefault();
        const v = videoRef.current;
        if (!v) return;
        if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
        else {
          v.pause();
          setPlaying(false);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeDemo]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
  };

  // Smooth pointer dragging on desktop title bar
  const onDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStart.current = { px: e.clientX, py: e.clientY, ox: offset.x, oy: offset.y };
    setDragging(true);
  };

  const onDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.px;
    const dy = e.clientY - dragStart.current.py;
    const maxX = Math.max(120, window.innerWidth * 0.42);
    const maxY = Math.max(100, window.innerHeight * 0.38);
    setOffset({
      x: Math.max(-maxX, Math.min(maxX, dragStart.current.ox + dx)),
      y: Math.max(-maxY, Math.min(maxY, dragStart.current.oy + dy)),
    });
  };

  const onDragEnd = () => {
    dragStart.current = null;
    setDragging(false);
  };

  const src = isMobile
    ? '/assets/video/prix-demo-9x16.mp4'
    : '/assets/video/prix-demo-16x9.mp4';
  const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <>
      {/* Rotating circular "play showreel" floating launcher when modal is closed */}
      {!open && (
        <button
          type="button"
          className="reel-fab"
          aria-label="Play PRIX demo video"
          onClick={openDemo}
        >
          <ShowreelRing idSuffix="fab" />
          <svg className="reel-play-tri" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z" />
          </svg>
        </button>
      )}

      {/* Draggable / PiP Cinema Demo Window */}
      {open && (
        <div
          className={`demo-backdrop${pip ? ' is-pip' : ''}`}
          role="dialog"
          aria-modal={!pip}
          aria-label="PRIX product demo video"
          onClick={(e) => {
            if (!pip && e.target === e.currentTarget) closeDemo();
          }}
        >
          <div
            ref={winRef}
            className={`demo-window${isMobile ? ' is-vertical' : ''}${pip ? ' is-pip' : ''}${dragging ? ' is-dragging' : ''}`}
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            }}
          >
            <div
              className="demo-bar"
              onPointerDown={onDragStart}
              onPointerMove={onDragMove}
              onPointerUp={onDragEnd}
              onPointerCancel={onDragEnd}
              onDoubleClick={() => setOffset({ x: 0, y: 0 })}
              title={isMobile ? undefined : 'Drag to move · Double-click to re-center'}
            >
              <span className="demo-title">
                <span className="demo-live-dot" aria-hidden="true" />
                PRIX Demo · {isMobile ? '9:16' : '16:9'}
                {!isMobile && <span className="demo-drag-hint">· drag to move</span>}
              </span>
              <div className="demo-win-actions">
                <button
                  type="button"
                  className="demo-icon-btn"
                  aria-label={pip ? 'Expand player' : 'Minimize to corner'}
                  onClick={() => {
                    setOffset({ x: 0, y: 0 });
                    setPip((v) => !v);
                  }}
                >
                  {pip ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 3H3v6m12-6h6v6m0 6v6h-6M3 15v6h6" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14" />
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  className="demo-icon-btn close"
                  aria-label="Close demo video"
                  onClick={closeDemo}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="demo-stage" onClick={togglePlay}>
              <video
                key={src}
                ref={videoRef}
                className="demo-video"
                src={src}
                poster={isMobile ? undefined : '/assets/video/poster.jpg'}
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              />
              {!playing && (
                <button
                  type="button"
                  className="demo-center-play"
                  aria-label="Play demo video"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                >
                  <ShowreelRing idSuffix="center" />
                  <svg className="reel-play-tri" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z" />
                  </svg>
                </button>
              )}
            </div>

            <div className="demo-controls">
              <button
                type="button"
                className="demo-ctrl-btn"
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={togglePlay}
              >
                {playing ? (
                  <svg className="filled" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg className="filled" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4.8a.8.8 0 0 1 1.2-.7l11.2 7.2a.8.8 0 0 1 0 1.4L8.2 19.9a.8.8 0 0 1-1.2-.7Z" />
                  </svg>
                )}
              </button>

              <div className="demo-scrub">
                <input
                  type="range"
                  min={0}
                  max={duration || 51}
                  step={0.1}
                  value={current}
                  aria-label="Seek demo video"
                  style={{ '--progress': `${pct}%` } as React.CSSProperties}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setCurrent(next);
                    if (videoRef.current) videoRef.current.currentTime = next;
                  }}
                />
              </div>

              <span className="demo-time">
                {fmtTime(current)} / {fmtTime(duration || 51)}
              </span>

              <button
                type="button"
                className="demo-ctrl-btn"
                aria-label={muted ? 'Unmute' : 'Mute'}
                onClick={toggleMute}
              >
                {muted ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 5 6 9H2v6h4l5 4V5ZM22 9l-6 6m0-6 6 6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                className="demo-ctrl-btn"
                aria-label="Fullscreen"
                onClick={toggleFullscreen}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
