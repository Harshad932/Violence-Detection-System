import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-on-brand-navy border-t border-console-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <Link to="/" className="flex items-center gap-gutter-sm shrink-0">
            <img
              src="/assets/threatlens-logo.jpg"
              alt="ThreatLens logo"
              className="w-9 h-9 object-contain rounded-sm shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-brand-navy leading-tight">
                ThreatLens
              </span>
              <span className="font-body text-body-sm text-console-muted">
                Automated violence detection for recorded surveillance review.
              </span>
            </div>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <Link
              to="/"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              Overview
            </Link>
            <Link
              to="/#how-it-works"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              How It Works
            </Link>
            <Link
              to="/about"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              About
            </Link>
            <Link
              to="/faq"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              Contact
            </Link>
            <Link
              to="/login"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              Create Account
            </Link>
          </nav>
        </div>

        <div className="pt-gutter-md border-t border-console-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="font-body text-body-sm text-console-muted">
            © 2027 ThreatLens · Computer Engineering Final Year Project
          </span>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/privacy"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="font-label text-label-md text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
