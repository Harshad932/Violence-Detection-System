import React from 'react';
import { Link } from 'react-router-dom';
import StaticPageLayout from '../components/StaticPageLayout';

const TOC = [
  { id: 'overview', label: '1. Overview' },
  { id: 'data-collected', label: '2. Information We Collect' },
  { id: 'video-processing', label: '3. Uploaded Video Processing' },
  { id: 'auth-storage', label: '4. Authentication & Local Storage' },
  { id: 'security', label: '5. Security Practices' },
  { id: 'retention', label: '6. Data Retention' },
  { id: 'rights', label: '7. Your Choices & Rights' },
  { id: 'contact', label: '8. Contact' },
];

export default function PrivacyPolicy() {
  return (
    <StaticPageLayout
      category="Legal"
      title="Privacy Policy"
      summary="How ThreatLens handles account credentials, session tokens, and uploaded surveillance video clips."
      updatedAt="January 1, 2027"
      toc={TOC}
    >
      <section
        id="overview"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          1. Overview
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          ThreatLens is a web-based violence detection and recorded surveillance video review application developed as a Computer Engineering Final Year Project. This Privacy Policy explains what information the application collects, how uploaded videos are processed during inference, and how authentication data is stored.
        </p>
      </section>

      <section
        id="data-collected"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          2. Information We Collect
        </h2>
        <ul className="list-disc pl-5 flex flex-col gap-2 font-body text-body-md text-dark-on-surface-variant">
          <li>
            <strong className="text-on-console-surface">Account Credentials:</strong> When you create an account, we store your username, email address, and a BCrypt-hashed version of your password in PostgreSQL. Plaintext passwords are never stored.
          </li>
          <li>
            <strong className="text-on-console-surface">Session Profile Data:</strong> While signed in, the web interface retrieves your user ID, username, and email from <code className="font-mono text-mono-sm text-accent-blue">/api/users/me</code> to display your active operator session.
          </li>
          <li>
            <strong className="text-on-console-surface">Uploaded Video Footage:</strong> Video files you choose to scan in the Detection Workspace are transmitted over HTTP multipart upload to the backend proxy and forwarded to the FastAPI inference service for frame sampling.
          </li>
        </ul>
      </section>

      <section
        id="video-processing"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          3. Uploaded Video Processing
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Your browser previews uploaded clips locally using an ephemeral object URL (<code className="font-mono text-mono-sm text-accent-blue">blob:</code>) which is revoked when you reset the clip or close the page. When you click <strong className="text-on-console-surface">Scan Video for Violence</strong>, the clip is processed into 16-frame temporal windows using OpenCV and evaluated by the VideoMAE classifier. Returned probability scores and flagged intervals are held only in your current browser session state and are cleared on refresh or sign-out.
        </p>
      </section>

      <section
        id="auth-storage"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          4. Authentication &amp; Local Storage
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          ThreatLens uses stateless JSON Web Tokens (JWT) instead of server-side cookie sessions. Your signed JWT token is stored in browser <code className="font-mono text-mono-sm text-accent-blue">localStorage</code> under the key <code className="font-mono text-mono-sm text-accent-blue">vds_jwt_token</code> and sent in the <code className="font-mono text-mono-sm text-accent-blue">Authorization: Bearer</code> header for protected endpoints. Signing out removes this token immediately.
        </p>
      </section>

      <section
        id="security"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          5. Security Practices
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Passwords are hashed using BCrypt (cost factor 12) before database persistence, and protected routes enforce stateless JWT verification on the Spring Boot API. Because this application is built as an academic engineering project, please avoid uploading sensitive real-world personal footage to shared or untrusted demo instances.
        </p>
      </section>

      <section
        id="retention"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          6. Data Retention
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Account records remain in PostgreSQL until removed by a database administrator. Temporary uploaded video files created during FastAPI inference are intended solely for the active prediction request and are not added to a public gallery or model training set by the web application.
        </p>
      </section>

      <section
        id="rights"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          7. Your Choices &amp; Rights
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          You may sign out at any time to clear your local JWT session token, reset your password via the Forgot Password page using your registered email and username, or request removal of your account from the project administrator running your deployment.
        </p>
      </section>

      <section
        id="contact"
        className="p-gutter-lg rounded-md bg-console-surface border border-console-border flex flex-col gap-gutter-sm scroll-mt-24"
      >
        <h2 className="font-headline text-headline-md text-on-console-surface">
          8. Contact
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Questions about privacy or data handling can be raised through the{' '}
          <Link to="/contact" className="text-accent-blue hover:underline">
            Contact page
          </Link>
          .
        </p>
      </section>
    </StaticPageLayout>
  );
}
