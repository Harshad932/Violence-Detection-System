import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Menu, X, Video } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleHowItWorks = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const target = document.getElementById('how-it-works');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      e.preventDefault();
      navigate('/#how-it-works');
    }
  };

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="bg-brand-navy text-on-brand-navy border-b border-console-border sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        {/* Brand mark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded shrink-0"
        >
          <img
            src="/assets/threatlens-logo.jpg"
            alt="ThreatLens shield and CCTV camera mark"
            className="w-10 h-10 object-contain rounded-sm shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-brand-navy leading-none">
              ThreatLens
            </span>
            <span className="font-label text-[11px] tracking-[0.2px] text-console-muted leading-tight mt-0.5">
              Surveillance Review
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`font-label text-label-lg transition-colors duration-state-change ease-state-change ${
              isActive('/')
                ? 'text-on-brand-navy'
                : 'text-console-muted hover:text-on-brand-navy'
            }`}
          >
            Overview
          </Link>

          <a
            href="/#how-it-works"
            onClick={handleHowItWorks}
            className="font-label text-label-lg text-console-muted hover:text-on-brand-navy transition-colors duration-state-change ease-state-change"
          >
            How It Works
          </a>

          <Link
            to="/about"
            className={`font-label text-label-lg transition-colors duration-state-change ease-state-change ${
              isActive('/about')
                ? 'text-on-brand-navy'
                : 'text-console-muted hover:text-on-brand-navy'
            }`}
          >
            About
          </Link>

          <div className="h-5 w-px bg-console-border" aria-hidden="true" />

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/detect"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                  isActive('/detect')
                    ? 'bg-dark-primary text-dark-on-primary'
                    : 'bg-console-surface border border-console-border text-on-console-surface hover:bg-console-elevated'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Workspace</span>
              </Link>

              <div
                className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-console-surface border border-console-border"
                title={`Signed in as ${user?.username || ''}`}
              >
                <span className="w-6 h-6 rounded-sm bg-console-elevated border border-console-border flex items-center justify-center font-mono text-mono-sm text-accent-blue">
                  {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
                </span>
                <span className="font-mono text-mono-sm text-on-console-surface max-w-[120px] truncate">
                  {user?.username}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-verdict-violence-dark-border bg-verdict-violence-dark-bg text-verdict-violence-console hover:bg-verdict-violence hover:text-on-verdict-violence font-label text-label-md transition-colors duration-state-change ease-state-change cursor-pointer"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className={`font-label text-label-lg px-3 py-2 rounded transition-colors duration-state-change ease-state-change ${
                  isActive('/login')
                    ? 'text-accent-blue'
                    : 'text-on-brand-navy hover:text-accent-blue'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change"
              >
                Create Account
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-console-border bg-console-surface text-on-console-surface hover:bg-console-elevated transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-console-surface border-t border-console-border px-4 py-4 flex flex-col gap-2">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded font-label text-label-lg text-on-console-surface hover:bg-console-elevated"
          >
            Overview
          </Link>
          <a
            href="/#how-it-works"
            onClick={handleHowItWorks}
            className="px-3 py-2.5 rounded font-label text-label-lg text-console-muted hover:text-on-console-surface hover:bg-console-elevated"
          >
            How It Works
          </a>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded font-label text-label-lg text-console-muted hover:text-on-console-surface hover:bg-console-elevated"
          >
            About
          </Link>
          <Link
            to="/faq"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded font-label text-label-lg text-console-muted hover:text-on-console-surface hover:bg-console-elevated"
          >
            FAQ
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded font-label text-label-lg text-console-muted hover:text-on-console-surface hover:bg-console-elevated"
          >
            Contact
          </Link>

          <div className="my-2 border-t border-console-border" />

          {isAuthenticated ? (
            <>
              <div className="px-3 py-1.5 font-mono text-mono-sm text-console-muted">
                Signed in as <span className="text-on-console-surface">{user?.username}</span>
              </div>
              <Link
                to="/detect"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container"
              >
                <Video className="w-4 h-4" />
                <span>Open Workspace</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-verdict-violence-dark-border bg-verdict-violence-dark-bg text-verdict-violence-console font-label text-label-lg"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-console-border bg-brand-navy text-on-brand-navy font-label text-label-lg"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
