import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import StaticPageLayout from '../components/StaticPageLayout';

const FAQ_ITEMS = [
  {
    q: 'Which video formats and file sizes are supported?',
    a: 'You can upload recorded clips in MP4, AVI, MOV, MKV, or WebM format up to 300 MB per file directly inside the Detection Workspace.',
  },
  {
    q: 'How does ThreatLens find exact violent timestamps?',
    a: 'OpenCV samples 16 frames (224×224) across 3.0-second windows throughout the clip. VideoMAE assigns a violence probability to each window, and adjacent windows above the alert threshold are merged into clickable incident intervals.',
  },
  {
    q: 'Can I sign in with either my username or my email?',
    a: 'Yes. The Sign In page accepts either your username or your registered email address in the single Username or Email field, matched against your password.',
  },
  {
    q: 'How does Forgot Password work?',
    a: 'Open the Forgot Password page from Sign In, enter your registered email address, username, new password, and confirm it. If the username and email match an existing account, the password is updated immediately without email verification.',
  },
  {
    q: 'Why does the model sometimes flag sports footage?',
    a: 'High-contact sports such as rugby, wrestling, or football tackles share rapid acceleration and physical-contact patterns with real altercations. ThreatLens highlights timestamps specifically so a human reviewer can verify the context.',
  },
  {
    q: 'Does ThreatLens support live 24/7 CCTV RTSP streams?',
    a: 'No. This release is designed specifically for uploading and reviewing recorded surveillance clips rather than live RTSP streaming.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <StaticPageLayout
      category="Help Center"
      title="Frequently Asked Questions"
      summary="Answers about supported video formats, sliding-window detection, account sign-in, and model limitations."
    >
      <div className="flex flex-col gap-gutter-sm">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-md bg-console-surface border border-console-border overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full px-gutter-lg py-4 flex items-center justify-between gap-4 text-left hover:bg-console-elevated/40 transition-colors cursor-pointer"
              >
                <span className="font-title text-title-md text-on-console-surface">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-console-muted shrink-0 transition-transform duration-state-change ${
                    isOpen ? 'rotate-180 text-accent-blue' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-gutter-lg pb-5 pt-1 border-t border-console-border">
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-title text-title-md text-on-console-surface">
            Still have a question?
          </h2>
          <p className="font-body text-body-sm text-console-muted">
            Reach out via the contact page or inspect the project architecture overview.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors shrink-0"
        >
          Contact Us
        </Link>
      </div>
    </StaticPageLayout>
  );
}
