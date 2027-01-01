import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldAlert, MessageSquare } from 'lucide-react';
import StaticPageLayout from '../components/StaticPageLayout';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <StaticPageLayout
      category="Support"
      title="Contact & Feedback"
      summary="Report false positives, ask technical questions about the VideoMAE pipeline, or share review feedback."
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
        {/* Form */}
        <div className="md:col-span-7 p-gutter-lg rounded-md bg-console-surface border border-console-border">
          {submitted ? (
            <div className="py-8 flex flex-col items-start gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-verdict-safe-dark-bg border border-verdict-safe-dark-border text-verdict-safe-console font-label text-label-md">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Feedback recorded locally</span>
              </div>
              <h2 className="font-headline text-headline-md text-on-console-surface">
                Thank you, {name}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Note: This academic demo build does not connect to an outbound email service, so your message was captured locally in the browser rather than emailed.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-2 px-4 py-2 rounded border border-console-border bg-brand-navy text-on-brand-navy font-label text-label-md hover:bg-console-elevated transition-colors cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="font-label text-label-md text-on-console-surface">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="font-label text-label-md text-on-console-surface">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-topic" className="font-label text-label-md text-on-console-surface">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue"
                >
                  <option>General Question</option>
                  <option>False Positive / Edge Case Report</option>
                  <option>Account &amp; Password Access</option>
                  <option>Privacy / Data Inquiry</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="font-label text-label-md text-on-console-surface">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your question, clip format, or observed timestamp behavior..."
                  className="w-full px-3.5 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue resize-y"
                />
              </div>

              <button
                type="submit"
                className="self-start px-5 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors cursor-pointer"
              >
                Submit Feedback
              </button>
            </form>
          )}
        </div>

        {/* Info cards */}
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <div className="p-gutter-md rounded-md bg-console-surface border border-console-border flex items-start gap-3">
            <Mail className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-on-console-surface">Project Team</h3>
              <p className="font-body text-body-sm text-console-muted">
                Computer Engineering Final Year Project · Automated Surveillance Video Review
              </p>
            </div>
          </div>

          <div className="p-gutter-md rounded-md bg-console-surface border border-console-border flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-verdict-caution-console shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-on-console-surface">Edge Case Reports</h3>
              <p className="font-body text-body-sm text-console-muted">
                Include the video format, duration, approximate timestamp, and window score when reporting false positives or missed segments.
              </p>
            </div>
          </div>

          <div className="p-gutter-md rounded-md bg-console-surface border border-console-border flex items-start gap-3">
            <MessageSquare className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-on-console-surface">Local Demo Note</h3>
              <p className="font-body text-body-sm text-console-muted">
                No external email server is configured in this repository; form submissions are acknowledged in-browser only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </StaticPageLayout>
  );
}
