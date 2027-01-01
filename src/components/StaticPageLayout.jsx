import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function StaticPageLayout({
  category,
  title,
  summary,
  updatedAt,
  toc = [],
  children,
}) {
  return (
    <div className="bg-brand-navy border-b border-console-border">
      {/* Header band */}
      <section className="bg-console-surface border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-10 lg:py-14 flex flex-col gap-gutter-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-mono text-mono-sm text-console-muted">
            <Link to="/" className="hover:text-on-console-surface transition-colors">
              Overview
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-accent-blue">{title}</span>
          </nav>

          <div className="flex flex-col gap-2 max-w-3xl pt-2">
            {category && (
              <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
                {category}
              </span>
            )}
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-console-surface">
              {title}
            </h1>
            {summary && (
              <p className="font-body text-body-lg text-dark-on-surface-variant">
                {summary}
              </p>
            )}
            {updatedAt && (
              <span className="font-mono text-mono-sm text-console-muted pt-1">
                Last updated: {updatedAt}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Body grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-10 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {toc.length > 0 && (
            <aside className="lg:col-span-3 lg:sticky lg:top-24">
              <div className="rounded-md bg-console-surface border border-console-border p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-console-muted uppercase tracking-wider">
                  On This Page
                </span>
                <nav className="flex flex-col gap-1">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="px-2.5 py-1.5 rounded-sm font-body text-body-sm text-dark-on-surface-variant hover:bg-console-elevated hover:text-on-console-surface transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}

          <div
            className={`${
              toc.length > 0 ? 'lg:col-span-9' : 'lg:col-span-12 max-w-4xl'
            } flex flex-col gap-gutter-lg`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
