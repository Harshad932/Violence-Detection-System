import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import AuthShell from '../components/AuthShell';
import {
  Mail,
  User,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!trimmedUsername) {
      setError('Please enter your username.');
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and re-entered password do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const responseMessage = await api.forgotPassword({
        email: trimmedEmail,
        username: trimmedUsername,
        newPassword,
        confirmPassword,
      });

      const msg =
        typeof responseMessage === 'string' && responseMessage.trim()
          ? responseMessage
          : 'Password updated successfully. You can now sign in with your new password.';

      setSuccessMessage(msg);

      setTimeout(() => {
        navigate('/login', {
          state: {
            registeredUsername: trimmedUsername,
            successNotice: 'Password changed successfully. Please sign in with your new password.',
          },
        });
      }, 1500);
    } catch (err) {
      setError(err.message || 'Could not reset password. Please check your username and email.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      badge="Password Reset"
      title="Reset your password"
      subtitle="Enter the email and username linked to your account along with your new password. If both match, your password will be updated immediately."
      footer={
        <>
          <p className="font-body text-body-sm text-console-muted">
            Remembered your password?{' '}
            <Link
              to="/login"
              className="font-label text-label-md text-accent-blue hover:underline"
            >
              Back to Sign In
            </Link>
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
            htmlFor="reset-email"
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
              id="reset-email"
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
          <label
            htmlFor="reset-username"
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
              id="reset-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              disabled={isLoading}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="reset-new-password"
              className="font-label text-label-md text-on-console-surface"
            >
              New Password
            </label>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                newPassword.length >= 8 ? 'text-verdict-safe-console' : 'text-console-muted'
              }`}
            >
              {newPassword.length}/8 min
            </span>
          </div>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="reset-new-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              disabled={isLoading}
              className="w-full pl-10 pr-10 py-2.5 rounded bg-brand-navy border border-console-border text-body-md text-on-brand-navy placeholder:text-console-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors disabled:opacity-50"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-console-muted hover:text-on-brand-navy transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="reset-confirm-password"
            className="font-label text-label-md text-on-console-surface"
          >
            Re-enter New Password
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-console-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="reset-confirm-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your new password"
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
              <span>Updating Password...</span>
            </>
          ) : (
            <>
              <span>Update Password</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}
