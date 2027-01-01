import React from 'react';
import { Link } from 'react-router-dom';
import StaticPageLayout from '../components/StaticPageLayout';
import { STACK_ITEMS } from '../data/homepageData';

const TOC = [
  { id: 'mission', label: 'Project Purpose' },
  { id: 'methodology', label: 'Model & Methodology' },
  { id: 'architecture', label: 'System Architecture' },
  { id: 'honest-scope', label: 'Scope & Limitations' },
];

export default function About() {
  return (
    <StaticPageLayout
      category="Project Overview"
      title="About ThreatLens"
      summary="A Computer Engineering Final Year Project focused on practical, timestamped violence detection for recorded surveillance footage."
      toc={TOC}
    >
      <section
        id="mission"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          Project Purpose
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Manually scrubbing through long recorded CCTV clips to locate a physical altercation is slow and error-prone. ThreatLens automates the initial triage pass: reviewers upload a video clip, inspect a per-window probability timeline, and click merged incident intervals to jump directly to the relevant second in the video player.
        </p>
      </section>

      <section
        id="methodology"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-md scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          Model &amp; Methodology
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Instead of classifying individual frames in isolation, ThreatLens uses a fine-tuned VideoMAE (Video Transformer) model initialized from <code className="font-mono text-mono-sm text-accent-blue">MCG-NJU/videomae-base-finetuned-kinetics</code> and trained for binary classification (<strong className="text-on-console-surface">Violence</strong> vs. <strong className="text-on-console-surface">Non-violence</strong>) on the Real Life Violence Situations dataset.
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-2">
          <div className="p-3.5 rounded bg-brand-navy border border-console-border flex flex-col gap-1">
            <dt className="font-label text-label-sm text-console-muted">Clip Sampling</dt>
            <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">16 frames / window</dd>
          </div>
          <div className="p-3.5 rounded bg-brand-navy border border-console-border flex flex-col gap-1">
            <dt className="font-label text-label-sm text-console-muted">Frame Resolution</dt>
            <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">224 × 224 px</dd>
          </div>
          <div className="p-3.5 rounded bg-brand-navy border border-console-border flex flex-col gap-1">
            <dt className="font-label text-label-sm text-console-muted">Window Stride</dt>
            <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">3.0 seconds</dd>
          </div>
        </dl>
      </section>

      <section
        id="architecture"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-md scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          System Architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {STACK_ITEMS.map((item) => (
            <div
              key={item.label}
              className="p-gutter-md rounded bg-brand-navy border border-console-border flex flex-col gap-1"
            >
              <span className="font-mono text-mono-sm text-accent-blue">{item.label}</span>
              <span className="font-title text-title-md text-on-brand-navy">{item.title}</span>
              <span className="font-body text-body-sm text-console-muted">{item.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        id="honest-scope"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          Scope &amp; Limitations
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          ThreatLens is built specifically for post-incident review of uploaded video recordings. It does not claim live 24/7 RTSP streaming or autonomous enforcement. High-contact sports, play-fighting, and sudden camera jitter remain known edge cases, which is why every result surfaces timestamps for human confirmation.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            to="/register"
            className="inline-flex items-center px-4 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors"
          >
            Create Account
          </Link>
          <Link
            to="/faq"
            className="inline-flex items-center px-4 py-2.5 rounded border border-console-border bg-brand-navy text-on-brand-navy font-label text-label-lg hover:bg-console-elevated transition-colors"
          >
            Read FAQ
          </Link>
        </div>
      </section>
    </StaticPageLayout>
  );
}
