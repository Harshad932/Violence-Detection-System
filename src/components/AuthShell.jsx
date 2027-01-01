import React from 'react';
import { Link } from 'react-router-dom';

export default function AuthShell({
  badge,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="bg-brand-navy border-b border-console-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Context Panel (Desktop) */}
          <aside className="hidden lg:flex lg:col-span-6 flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-sm bg-console-surface border border-console-border">
                <span className="w-2 h-2 rounded-full bg-accent-blue" aria-hidden="true" />
                <span className="font-mono text-mono-sm text-accent-blue">
                  ThreatLens Operator Access
                </span>
              </div>
              <h1 className="font-display text-display-md text-on-brand-navy">
                Review recorded surveillance clips with timestamped clarity.
              </h1>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Sign in to upload footage, run 16-frame VideoMAE sliding-window analysis, and jump straight to flagged incident intervals.
              </p>
            </div>

            <div className="rounded-md bg-console-surface border border-console-border overflow-hidden max-w-xl">
              <div className="bg-console-elevated border-b border-console-border px-gutter-md py-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-on-console-surface">
                  north_corridor_cam04.mp4
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-verdict-violence-dark-bg border border-verdict-violence-dark-border font-label text-[11px] text-verdict-violence-console">
                  VIOLENCE · 0.94
                </span>
              </div>
              <div className="relative aspect-video bg-brand-navy overflow-hidden">
                <img
                  src="/images/cctv_corridor_incident.jpg"
                  alt="CCTV corridor surveillance review preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-sm bg-brand-navy border border-console-border font-mono text-mono-sm text-on-brand-navy tabular-nums">
                  00:12 – 00:18 · Peak p = 0.94
                </div>
              </div>
              <div className="px-gutter-md py-3 bg-console-surface grid grid-cols-3 gap-3 border-t border-console-border">
                <div className="flex flex-col">
                  <span className="font-label text-[11px] text-console-muted">Formats</span>
                  <span className="font-mono text-mono-sm text-on-brand-navy">MP4, AVI, MOV</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[11px] text-console-muted">Window</span>
                  <span className="font-mono text-mono-sm text-on-brand-navy tabular-nums">3.0s · 16 fr</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[11px] text-console-muted">Auth</span>
                  <span className="font-mono text-mono-sm text-on-brand-navy">BCrypt + JWT</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Form Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-md bg-console-surface border border-console-border p-6 sm:p-8 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <Link to="/" className="inline-flex items-center gap-gutter-sm self-start mb-1">
                  <img
                    src="/assets/threatlens-logo.jpg"
                    alt="ThreatLens mark"
                    className="w-9 h-9 object-contain rounded-sm shrink-0"
                  />
                  <span className="font-title text-title-md text-on-console-surface">
                    ThreatLens
                  </span>
                </Link>
                {badge && (
                  <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
                    {badge}
                  </span>
                )}
                <h2 className="font-headline text-headline-lg text-on-console-surface">
                  {title}
                </h2>
                <p className="font-body text-body-md text-console-muted">
                  {subtitle}
                </p>
              </div>

              {children}

              {footer && (
                <div className="pt-gutter-md border-t border-console-border flex flex-col gap-2 text-center">
                  {footer}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
