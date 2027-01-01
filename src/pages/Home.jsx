import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ArrowRight,
  Video,
  AlertTriangle,
  CheckCircle2,
  CloudUpload,
} from 'lucide-react';
import {
  HERO_WINDOWS,
  HERO_SEGMENTS,
  FILMSTRIP_FRAMES,
  DETECTION_CLASSES,
  USE_CASES,
  STACK_ITEMS,
} from '../data/homepageData';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [activeIdx, setActiveIdx] = useState(6);

  const activeWindow = HERO_WINDOWS[activeIdx - 1] || HERO_WINDOWS[5];
  const isViolent = activeWindow.verdict === 'Violence';
  const activeFrameSrc = isViolent
    ? activeWindow.seg === 'seg-2'
      ? '/images/cctv_street_altercation.jpg'
      : '/images/cctv_corridor_incident.jpg'
    : '/images/cctv_courtyard_normal.jpg';
  const activeCamLabel = isViolent
    ? activeWindow.seg === 'seg-2'
      ? 'CAM-07 · PARKING WALKWAY'
      : 'CAM-04 · NORTH CORRIDOR'
    : 'CAM-02 · COURTYARD WALKWAY';

  return (
    <div className="bg-brand-navy text-on-brand-navy">
      {/* 1. High-Impact Dark Hero Showcase */}
      <section className="bg-brand-navy border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Copy Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-sm bg-console-surface border border-console-border">
                <span className="w-2 h-2 rounded-full bg-accent-blue" aria-hidden="true" />
                <span className="font-mono text-mono-sm text-accent-blue">
                  Automated CCTV Violence Review
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-brand-navy">
                Upload surveillance footage. Find every violent second.
              </h1>

              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
                Drop any recorded video clip (MP4, AVI, MOV, MKV). ThreatLens scans it automatically in 3.0-second windows using a fine-tuned VideoMAE model and highlights the exact timestamps where violence occurs so you can jump straight to review.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              {isAuthenticated ? (
                <Link
                  to="/detect"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
                  >
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded border border-console-border bg-console-surface text-on-console-surface font-label text-label-lg hover:bg-console-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
                  >
                    <span>Sign In</span>
                  </Link>
                </>
              )}

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-gutter-xs px-2 py-2 font-label text-label-lg text-accent-blue hover:underline"
              >
                How It Works
              </a>
            </div>

            {/* Honest Factual Spec Row */}
            <dl className="pt-gutter-md border-t border-console-border grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm text-console-muted">Video Formats</dt>
                <dd className="font-mono text-mono-sm text-on-brand-navy">MP4, AVI, MOV, MKV</dd>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm text-console-muted">Scan Window</dt>
                <dd className="font-mono text-mono-sm text-on-brand-navy tabular-nums">3.0s · 16 frames</dd>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-sm text-console-muted">Alert Threshold</dt>
                <dd className="font-mono text-mono-sm text-on-brand-navy tabular-nums">Threshold: 0.90</dd>
              </div>
            </dl>
          </div>

          {/* Right Interactive Hero Console (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-console-surface border border-console-border rounded-md overflow-hidden">
              {/* Console Top Bar */}
              <div className="bg-console-elevated border-b border-console-border px-gutter-md py-3 flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <Video className="w-4 h-4 text-accent-blue shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-md text-on-console-surface">
                    north_corridor_cam04.mp4
                  </span>
                  <span className="font-mono text-mono-sm text-console-muted tabular-nums">
                    · 00:42
                  </span>
                </div>
                <span
                  role="status"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm font-label text-label-sm border ${
                    isViolent
                      ? 'bg-verdict-violence-dark-bg border-verdict-violence-dark-border text-verdict-violence-console'
                      : 'bg-verdict-safe-dark-bg border-verdict-safe-dark-border text-verdict-safe-console'
                  }`}
                >
                  {isViolent ? (
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isViolent ? 'VIOLENCE' : 'NON-VIOLENCE'}</span>
                </span>
              </div>

              {/* Real CCTV Surveillance Viewport */}
              <div className="relative aspect-video bg-brand-navy overflow-hidden border-b border-console-border">
                <img
                  src={activeFrameSrc}
                  alt={
                    isViolent
                      ? 'CCTV corridor surveillance footage showing physical altercation flagged by ThreatLens'
                      : 'CCTV courtyard surveillance footage showing normal walking activity'
                  }
                  className="w-full h-full object-cover"
                />

                {/* Detection Framing Overlay (Visible only during Violence windows) */}
                {isViolent && (
                  <div className="absolute top-1/4 right-[18%] sm:right-1/4 w-36 sm:w-44 h-28 sm:h-36 border-2 border-verdict-violence-bright rounded-sm pointer-events-none">
                    <span className="inline-block px-1.5 py-0.5 bg-verdict-violence text-on-verdict-violence font-mono text-[11px] sm:text-mono-sm tabular-nums">
                      ALTERCATION · {activeWindow.prob.toFixed(2)}
                    </span>
                  </div>
                )}

                {/* Top-Left Camera ID */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-brand-navy border border-console-border">
                  <span className="font-mono text-[11px] sm:text-mono-sm text-on-brand-navy">
                    {activeCamLabel}
                  </span>
                </div>

                {/* Top-Right Playhead & Probability */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-sm bg-brand-navy border border-console-border flex items-center gap-gutter-sm">
                  <span className="font-mono text-[11px] sm:text-mono-sm text-on-brand-navy tabular-nums">
                    {activeWindow.time} / 00:42
                  </span>
                  <span className="text-console-muted" aria-hidden="true">|</span>
                  <span
                    className={`font-mono text-[11px] sm:text-mono-sm tabular-nums ${
                      isViolent ? 'text-verdict-violence-console' : 'text-verdict-safe-console'
                    }`}
                  >
                    p = {activeWindow.prob.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Probability Scrubber & Clickable Flagged Timestamps */}
              <div className="p-gutter-md bg-console-surface flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-on-console-surface">
                      Window Probability Timeline
                    </span>
                    <span className="font-mono text-mono-sm text-accent-blue tabular-nums">
                      Threshold: 0.90
                    </span>
                  </div>
                  <div
                    className="grid gap-1 items-end h-12 px-2 py-1.5 rounded bg-brand-navy border border-console-border"
                    style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}
                  >
                    {HERO_WINDOWS.map((w) => {
                      const heightPct = Math.max(16, Math.round(w.prob * 100));
                      const barViolent = w.prob >= 0.9;
                      const isActiveBar = w.idx === activeIdx;

                      return (
                        <button
                          key={w.idx}
                          type="button"
                          onClick={() => setActiveIdx(w.idx)}
                          aria-label={`Jump to ${w.time} (${w.verdict}, p=${w.prob.toFixed(2)})`}
                          title={`${w.time} · p = ${w.prob.toFixed(2)}`}
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
                            barViolent
                              ? isActiveBar
                                ? 'bg-verdict-violence-bright ring-2 ring-on-brand-navy'
                                : 'bg-verdict-violence-bright opacity-80 hover:opacity-100'
                              : isActiveBar
                                ? 'bg-verdict-safe-bright ring-2 ring-on-brand-navy'
                                : 'bg-console-elevated hover:bg-accent-blue'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  {HERO_SEGMENTS.map((seg) => {
                    const isSegActive = activeWindow.seg === seg.id;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() => setActiveIdx(seg.targetIdx)}
                        className={`text-left p-2.5 rounded transition-colors duration-state-change ease-state-change flex flex-col gap-gutter-xs cursor-pointer ${
                          isSegActive
                            ? seg.isViolent
                              ? 'bg-verdict-violence-dark-bg border border-verdict-violence-bright'
                              : 'bg-verdict-safe-dark-bg border border-verdict-safe-bright'
                            : 'bg-console-elevated border border-console-border hover:border-console-muted'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-gutter-xs">
                          <span className="font-mono text-mono-sm text-on-console-surface tabular-nums">
                            {seg.range}
                          </span>
                          <span
                            className={`font-label text-[11px] font-bold tracking-[0.2px] ${
                              seg.isViolent
                                ? 'text-verdict-violence-console'
                                : 'text-verdict-safe-console'
                            }`}
                          >
                            {seg.verdict}
                          </span>
                        </div>
                        <span className="font-mono text-mono-sm text-console-muted tabular-nums">
                          Peak p = {seg.peak} · Jump
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual 16-Frame VideoMAE Strip */}
      <section className="bg-console-surface border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
                Inside Temporal Deep Learning
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-console-surface">
                How ThreatLens actually sees a video
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Instead of guessing from a single static image, OpenCV samples 16 consecutive frames (224×224) across every 3.0-second window. VideoMAE scores motion across those frames and spikes when a physical altercation begins.
              </p>
            </div>
            <div className="px-3 py-2 rounded bg-brand-navy border border-console-border shrink-0 self-start md:self-auto">
              <span className="font-mono text-mono-sm text-on-brand-navy tabular-nums">
                16 frames / 3.0s window · Threshold: 0.90
              </span>
            </div>
          </div>

          <div className="p-gutter-md sm:p-gutter-lg rounded-md bg-brand-navy border border-console-border flex flex-col gap-gutter-lg">
            {/* Sequential Frame Filmstrip */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-sm">
              {FILMSTRIP_FRAMES.map((frame) => (
                <div key={frame.badge} className="flex flex-col gap-gutter-xs">
                  <div
                    className={`relative aspect-video rounded-sm overflow-hidden ${
                      frame.flagged
                        ? 'border-2 border-verdict-violence-bright'
                        : 'border border-console-border'
                    }`}
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute bottom-1 left-1 px-1.5 py-0.5 rounded-sm font-mono text-[11px] tabular-nums ${
                        frame.flagged
                          ? 'bg-verdict-violence text-on-verdict-violence'
                          : 'bg-brand-navy text-verdict-safe-console'
                      }`}
                    >
                      {frame.badge}
                    </span>
                  </div>
                  <span
                    className={`font-body text-body-sm ${
                      frame.flagged ? 'text-verdict-violence-console' : 'text-console-muted'
                    }`}
                  >
                    {frame.caption}
                  </span>
                </div>
              ))}
            </div>

            {/* Aligned Probability Bars */}
            <div className="pt-gutter-md border-t border-console-border flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-label-sm text-console-muted">
                  Per-Window Violence Probability
                </span>
                <span className="font-mono text-mono-sm text-verdict-violence-console tabular-nums">
                  Merged Flagged Segment: 00:12 – 00:18
                </span>
              </div>
              <div className="grid grid-cols-6 gap-gutter-sm items-end h-16 pt-2">
                {FILMSTRIP_FRAMES.map((frame) => (
                  <div
                    key={frame.badge}
                    className={`${frame.barHeightClass} rounded-sm ${
                      frame.flagged ? 'bg-verdict-violence-bright' : 'bg-verdict-safe-bright'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works (3 Visual Workflow Stages) */}
      <section id="how-it-works" className="bg-brand-navy border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
              3-Step Workflow
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-brand-navy">
              From raw recording to verified timestamps
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {/* Stage 1: Upload */}
            <article className="h-full p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-accent-blue">
                  01 · UPLOAD YOUR FOOTAGE
                </span>
                <h3 className="font-headline text-headline-md text-on-console-surface">
                  Drop recorded surveillance clips
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Upload MP4, AVI, MOV, or MKV files up to 300 MB into the authenticated Detection Workspace and preview playback immediately.
                </p>
              </div>
              <div className="p-4 rounded bg-brand-navy border border-dashed border-dark-primary flex flex-col items-center justify-center gap-gutter-xs text-center">
                <CloudUpload className="w-6 h-6 text-accent-blue" aria-hidden="true" />
                <span className="font-label text-label-md text-on-brand-navy">
                  Drop surveillance clip here
                </span>
                <span className="font-mono text-mono-sm text-console-muted">
                  MP4 · AVI · MOV · MKV (max 300 MB)
                </span>
              </div>
            </article>

            {/* Stage 2: Scan */}
            <article className="h-full p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-accent-blue">
                  02 · AI SCANS EVERY WINDOW
                </span>
                <h3 className="font-headline text-headline-md text-on-console-surface">
                  16-frame VideoMAE inference
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  FastAPI + OpenCV sample 16 frames (224×224) across 3.0-second sliding windows. Fine-tuned VideoMAE scores each window against your threshold.
                </p>
              </div>
              <div className="p-4 rounded bg-brand-navy border border-console-border flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-console-muted">Sliding Window</span>
                  <span className="font-mono text-mono-sm text-accent-blue tabular-nums">
                    3.0s · 16 frames
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  <div className="h-2 rounded-sm bg-verdict-safe-bright" />
                  <div className="h-2 rounded-sm bg-verdict-violence-bright" />
                  <div className="h-2 rounded-sm bg-verdict-violence-bright" />
                  <div className="h-2 rounded-sm bg-verdict-safe-bright" />
                </div>
                <span className="font-mono text-mono-sm text-console-muted tabular-nums">
                  Threshold: 0.90 · Segment merge ON
                </span>
              </div>
            </article>

            {/* Stage 3: Jump */}
            <article className="h-full p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-accent-blue">
                  03 · JUMP TO FLAGGED SECONDS
                </span>
                <h3 className="font-headline text-headline-md text-on-console-surface">
                  Click any timestamp to verify
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Adjacent high-probability windows merge into clean incident intervals. Click a timestamp to seek the video player straight to that moment.
                </p>
              </div>
              <div className="p-3 rounded bg-brand-navy border border-console-border flex flex-col gap-gutter-xs">
                <div className="px-2.5 py-1.5 rounded-sm bg-verdict-violence-dark-bg border border-verdict-violence-dark-border flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-on-console-surface tabular-nums">
                    00:12 – 00:18
                  </span>
                  <span className="font-label text-label-sm text-verdict-violence-console tabular-nums">
                    VIOLENCE · 0.94
                  </span>
                </div>
                <div className="px-2.5 py-1.5 rounded-sm bg-console-elevated border border-console-border flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-on-console-surface tabular-nums">
                    00:28 – 00:32
                  </span>
                  <span className="font-label text-label-sm text-verdict-violence-console tabular-nums">
                    VIOLENCE · 0.91
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Classification & Edge Cases */}
      <section className="bg-console-surface border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
              Classification &amp; Edge Cases
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-console-surface">
              What ThreatLens detects — and why humans stay in the loop
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {DETECTION_CLASSES.map((item) => (
              <article
                key={item.title}
                className={`h-full rounded-md bg-brand-navy border ${item.borderStyle} overflow-hidden flex flex-col`}
              >
                <div className={`relative aspect-video overflow-hidden border-b ${item.borderStyle}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm font-label text-label-sm ${item.badgeStyle}`}
                  >
                    {item.badge}
                  </div>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-title text-title-lg text-on-brand-navy">{item.title}</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who It Helps / Real Use Cases */}
      <section className="bg-brand-navy border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
              Where It Fits
            </span>
            <h2 className="font-headline text-headline-lg text-on-brand-navy">
              Built for post-incident video review
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {USE_CASES.map((uc) => (
              <div
                key={uc.title}
                className="h-full p-gutter-md rounded-md bg-console-surface border border-console-border flex items-center gap-gutter-md"
              >
                <img
                  src={uc.image}
                  alt={uc.alt}
                  className="w-24 h-20 object-cover rounded-sm border border-console-border shrink-0"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-on-console-surface">{uc.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {uc.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Compact Engineering Stack & Honest Scope */}
      <section className="bg-console-surface border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-console-surface">System Architecture</h2>
            <span className="font-body text-body-sm text-console-muted">
              Recorded clip inspection · Does not claim live 24/7 RTSP streaming
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {STACK_ITEMS.map((item) => (
              <div
                key={item.label}
                className="h-full p-gutter-md rounded bg-brand-navy border border-console-border flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-mono-sm text-accent-blue">{item.label}</span>
                <span className="font-title text-title-md text-on-brand-navy">{item.title}</span>
                <span className="font-body text-body-sm text-console-muted">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Call to Action */}
      <section className="bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-section flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <h2 className="font-headline text-headline-lg text-on-brand-navy">
              Ready to scan your first surveillance clip?
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Create an account to open the Detection Workspace, or sign in to continue reviewing flagged segments.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            {isAuthenticated ? (
              <Link
                to="/detect"
                className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
              >
                Open Workspace
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
                >
                  Create Account
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded border border-console-border bg-console-surface text-on-console-surface font-label text-label-lg hover:bg-console-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
