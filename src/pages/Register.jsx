import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/AuthShell';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();

    if (!trimmedUsername) {
      setError('Username cannot be empty.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid email address.');
      return;
    }

    if (!password || password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const responseMessage = await register(trimmedUsername, trimmedEmail, password);
      setSuccessMessage(
        typeof responseMessage === 'string' && responseMessage.trim()
          ? responseMessage
          : 'Account created successfully. Redirecting to Sign In...'
      );

      setTimeout(() => {
        navigate('/login', {
          state: {
            registeredUsername: trimmedUsername,
            successNotice: 'Account created successfully. Please sign in with your password.',
          },
        });
      }, 1200);
    } catch (err) {
      setError(err.message || 'Registration failed. Please check your details and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      badge="Create Account"
      title="Set up your workspace"
      subtitle="Register an account to upload surveillance clips and inspect flagged timestamps."
      footer={
        <>
          <p className="font-body text-body-sm text-console-muted">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-label text-label-md text-accent-blue hover:underline"
            >
              Sign In
            </Link>
          </p>
          <p className="font-body text-[12px] text-console-muted">
            By registering, you agree to our{' '}
            <Link to="/terms" className="text-on-console-surface hover:underline">
              Terms &amp; Conditions
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-on-console-surface hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </>
      }
    >
      {successMessage && (
        <div
          role="status"
          className="p-3.5 rounded bg-verdict-safe-dark-bg border border-verdict-safe-dark-border flex items-start gap-2.5 text-verdict-safe-console font-body text-body-sm"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{successMessage}</span>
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
            htmlFor="register-username"
            className="font-label text-label-md text-on-console-surface"
          >
            Username
          </label>
          <div className="relative">
            <User
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. security_lead"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-email"
            className="font-label text-label-md text-on-console-surface"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="analyst@campus.edu"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="register-password"
              className="font-label text-label-md text-on-console-surface"
            >
              Password
            </label>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                password.length >= 8 ? 'text-verdict-safe-console' : 'text-console-muted'
              }`}
            >
              {password.length}/8 min
            </span>
          </div>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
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

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-confirm"
            className="font-label text-label-md text-on-console-surface"
          >
            Confirm Password
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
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
              <span>Creating Account...</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}
