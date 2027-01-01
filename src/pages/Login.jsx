import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/AuthShell';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/detect';

  useEffect(() => {
    if (location.state?.registeredUsername) {
      setIdentifier(location.state.registeredUsername);
    }
    if (location.state?.successNotice) {
      setSuccessNotice(location.state.successNotice);
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessNotice('');

    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier || !password) {
      setError('Please enter your username or email and your password.');
      return;
    }

    setIsLoading(true);
    try {
      await login(trimmedIdentifier, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      badge="Sign In"
      title="Welcome back"
      subtitle="Enter your username or email address with your password to open the Detection Workspace."
      footer={
        <>
          <p className="font-body text-body-sm text-console-muted">
            Need an operator account?{' '}
            <Link
              to="/register"
              className="font-label text-label-md text-accent-blue hover:underline"
            >
              Create Account
            </Link>
          </p>
          <Link
            to="/"
            className="font-label text-label-md text-console-muted hover:text-on-console-surface transition-colors"
          >
            Back to Overview
          </Link>
        </>
      }
    >
      {successNotice && (
        <div
          role="status"
          className="p-3.5 rounded bg-verdict-safe-dark-bg border border-verdict-safe-dark-border flex items-start gap-2.5 text-verdict-safe-console font-body text-body-sm"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{successNotice}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded bg-verdict-violence-dark-bg border border-verdict-violence-dark-border flex items-start gap-2.5 text-verdict-violence-console font-body text-body-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-identifier"
            className="font-label text-label-md text-on-console-surface"
          >
            Username or Email
          </label>
          <div className="relative">
            <User
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="analyst01 or analyst@domain.com"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="font-label text-label-md text-on-console-surface"
            >
              Password
            </label>
            <Link
              to="/forgot-password"
              className="font-label text-label-md text-accent-blue hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              disabled={isLoading}
              className="w-full pl-10 pr-10 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-console-muted hover:text-on-brand-navy transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors duration-state-change ease-state-change disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-dark-on-primary border-t-transparent rounded-full animate-spin" />
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}
