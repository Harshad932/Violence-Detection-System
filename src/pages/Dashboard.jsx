import React, { useState, useRef, useEffect } from 'react';
import {
  CloudUpload,
  Video,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  User,
  Mail,
  Play,
  ScanSearch,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const MAX_FILE_BYTES = 300 * 1024 * 1024;
const DEFAULT_THRESHOLD = 0.9;

function formatTime(seconds) {
  const safe = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function normalizeProbability(value) {
  const num = typeof value === 'number' && !Number.isNaN(value) ? value : 0;
  return num > 1 ? num / 100 : Math.max(0, num);
}

export default function Dashboard() {
  const { user, token } = useAuth();

  const [videoFile, setVideoFile] = useState(null);
  const [videoSrc, setVideoSrc] = useState(null);
  const [videoName, setVideoName] = useState('');
  const [videoSize, setVideoSize] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [activeWindowIdx, setActiveWindowIdx] = useState(null);
  const [error, setError] = useState('');
  const [sessionHistory, setSessionHistory] = useState([]);

  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (videoSrc && videoSrc.startsWith('blob:')) {
        URL.revokeObjectURL(videoSrc);
      }
    };
  }, [videoSrc]);

  const loadVideo = (file) => {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setError('Video file is too large. Maximum supported file size is 300 MB.');
      return;
    }

    if (videoSrc && videoSrc.startsWith('blob:')) {
      URL.revokeObjectURL(videoSrc);
    }

    const url = URL.createObjectURL(file);
    setVideoFile(file);
    setVideoSrc(url);
    setVideoName(file.name);
    setVideoSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);
    setResult(null);
    setActiveWindowIdx(null);
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) loadVideo(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      loadVideo(file);
    } else if (file) {
      setError('Please drop a valid video file (MP4, AVI, MOV, MKV, or WebM).');
    }
  };

  const seekTo = (sec, windowIndex = null) => {
    if (windowIndex !== null) {
      setActiveWindowIdx(windowIndex);
    }
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Number(sec) || 0);
      videoRef.current.play().catch(() => {});
    }
  };

  const handleAnalyze = async () => {
    if (!videoFile) {
      setError('Please upload a video file first.');
      return;
    }

    if (videoFile.size > MAX_FILE_BYTES) {
      setError('Video file is too large. Maximum supported file size is 300 MB.');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setResult(null);
    setActiveWindowIdx(null);

    try {
      const response = await api.predictViolence(videoFile, token);

      const isViolent =
        response.is_violent !== undefined
          ? Boolean(response.is_violent)
          : Boolean(response.isViolent);

      const confidenceProb = normalizeProbability(response.confidence);
      const violenceProb = normalizeProbability(
        response.violence_probability ?? response.violenceProbability ?? confidenceProb
      );
      const maxProb = normalizeProbability(
        response.max_violence_probability ?? response.maxViolenceProbability ?? violenceProb
      );

      const windowsRaw = Array.isArray(response.windows) ? response.windows : [];
      const segmentsRaw = Array.isArray(response.segments) ? response.segments : [];
      const windowsAnalyzed = response.windows_analyzed ?? windowsRaw.length;
      const flaggedWindows = response.flagged_windows ?? 0;
      const violenceRatio = normalizeProbability(
        response.violence_ratio ??
          (windowsAnalyzed > 0 ? flaggedWindows / windowsAnalyzed : 0)
      );

      const normalizedResult = {
        label: response.label || (isViolent ? 'Violence' : 'Non-violence'),
        isViolent,
        confidencePct: (confidenceProb * 100).toFixed(1),
        violencePct: (violenceProb * 100).toFixed(1),
        nonViolencePct: Math.max(0, 100 - violenceProb * 100).toFixed(1),
        maxProb,
        violenceRatioPct: (violenceRatio * 100).toFixed(1),
        windowsAnalyzed,
        flaggedWindows,
        windows: windowsRaw.map((w, i) => ({
          idx: i,
          startSec: Number(w.start_sec ?? w.startSec ?? 0),
          endSec: Number(w.end_sec ?? w.endSec ?? 0),
          prob: normalizeProbability(w.violence_probability ?? w.violenceProbability ?? 0),
        })),
        segments: segmentsRaw.map((s) => ({
          startSec: Number(s.start_sec ?? s.startSec ?? 0),
          endSec: Number(s.end_sec ?? s.endSec ?? 0),
          maxProb: normalizeProbability(s.max_probability ?? s.maxProbability ?? 0),
        })),
        summary: isViolent
          ? `Flagged ${flaggedWindows} of ${windowsAnalyzed} sampled windows above threshold. Select a timestamp segment to jump directly to that moment.`
          : 'No sampled temporal windows crossed the violence threshold for this clip.',
      };

      setResult(normalizedResult);

      if (normalizedResult.windows.length > 0) {
        let peakIdx = 0;
        normalizedResult.windows.forEach((w, idx) => {
          if (w.prob > normalizedResult.windows[peakIdx].prob) peakIdx = idx;
        });
        setActiveWindowIdx(peakIdx);
      }

      setSessionHistory((prev) => [
        {
          id: `${Date.now()}-${videoName}`,
          name: videoName,
          size: videoSize,
          isViolent,
          maxProb: maxProb.toFixed(2),
          flaggedWindows,
          windowsAnalyzed,
          segmentsCount: normalizedResult.segments.length,
          scannedAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
        ...prev.slice(0, 7),
      ]);
    } catch (err) {
      setError(err.message || 'An error occurred during video analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    if (videoSrc && videoSrc.startsWith('blob:')) {
      URL.revokeObjectURL(videoSrc);
    }
    setVideoFile(null);
    setVideoSrc(null);
    setVideoName('');
    setVideoSize('');
    setResult(null);
    setActiveWindowIdx(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const verdictBadge = () => {
    if (isAnalyzing) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-console-surface border border-console-border font-mono text-mono-sm text-accent-blue">
          SCANNING
        </span>
      );
    }
    if (!result) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-console-surface border border-console-border font-mono text-mono-sm text-console-muted">
          {videoSrc ? 'READY' : 'AWAITING CLIP'}
        </span>
      );
    }
    if (result.isViolent) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-verdict-violence-dark-bg border border-verdict-violence-dark-border font-label text-label-sm text-verdict-violence-console">
          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
          VIOLENCE
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-verdict-safe-dark-bg border border-verdict-safe-dark-border font-label text-label-sm text-verdict-safe-console">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        NON-VIOLENCE
      </span>
    );
  };

  return (
    <div className="bg-brand-navy border-b border-console-border">
      {/* Workspace Header Strip */}
      <div className="bg-console-surface border-b border-console-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-accent-blue uppercase tracking-wider">
              Detection Workspace
            </span>
            <h1 className="font-headline text-headline-lg text-on-console-surface">
              Surveillance Video Review Console
            </h1>
            <p className="font-body text-body-md text-console-muted">
              Upload a recorded clip to run 3.0-second sliding-window VideoMAE analysis and jump directly to flagged intervals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-brand-navy border border-console-border font-mono text-mono-sm text-on-brand-navy">
              <User className="w-3.5 h-3.5 text-accent-blue" aria-hidden="true" />
              <span>{user?.username}</span>
            </div>
            {user?.email && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-brand-navy border border-console-border font-mono text-mono-sm text-console-muted">
                <Mail className="w-3.5 h-3.5 text-accent-blue" aria-hidden="true" />
                <span>{user.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-8 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Column: Video Player & Probability Timeline (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="bg-console-surface border border-console-border rounded-md overflow-hidden">
              {/* Top Bar */}
              <div className="bg-console-elevated border-b border-console-border px-gutter-md py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Video className="w-4 h-4 text-accent-blue shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-md text-on-console-surface truncate">
                    {videoName || 'no_clip_loaded.mp4'}
                  </span>
                  {videoSize && (
                    <span className="font-mono text-mono-sm text-console-muted tabular-nums shrink-0">
                      · {videoSize}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {verdictBadge()}
                  {videoSrc && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-console-border bg-console-surface hover:bg-brand-navy font-label text-label-sm text-console-muted hover:text-on-console-surface transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Viewport: Dropzone OR Video Player */}
              {!videoSrc ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`p-8 sm:p-14 m-4 rounded border border-dashed flex flex-col items-center justify-center text-center gap-gutter-sm min-h-[340px] transition-colors ${
                    isDragging
                      ? 'border-accent-blue bg-console-elevated'
                      : 'border-dark-primary bg-brand-navy'
                  }`}
                >
                  <div className="w-12 h-12 rounded bg-console-surface border border-console-border flex items-center justify-center text-accent-blue">
                    <CloudUpload className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-title text-title-lg text-on-brand-navy">
                      Drop surveillance clip here
                    </h2>
                    <p className="font-body text-body-sm text-console-muted max-w-sm">
                      Select a recorded video file from your computer to preview playback and run automated violence detection.
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-console-muted">
                    MP4 · AVI · MOV · MKV · WebM (max 300 MB)
                  </span>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="workspace-video-upload"
                  />
                  <label
                    htmlFor="workspace-video-upload"
                    className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors cursor-pointer"
                  >
                    Browse Video File
                  </label>
                </div>
              ) : (
                <>
                  <div className="relative aspect-video bg-brand-navy border-b border-console-border overflow-hidden">
                    <video
                      ref={videoRef}
                      src={videoSrc}
                      className="w-full h-full object-contain"
                      controls
                    />
                    {isAnalyzing && (
                      <div className="absolute top-3 left-3 px-3 py-1.5 rounded-sm bg-brand-navy border border-accent-blue font-mono text-mono-sm text-accent-blue flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full border-2 border-console-border border-t-accent-blue animate-spin" />
                        <span>Scanning 3.0s windows...</span>
                      </div>
                    )}
                  </div>

                  {/* Interactive Timeline Scrubber */}
                  <div className="p-gutter-md bg-console-surface flex flex-col gap-gutter-md">
                    {result && result.windows.length > 0 && (
                      <div className="flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-on-console-surface">
                            Window Probability Timeline
                          </span>
                          <span className="font-mono text-mono-sm text-accent-blue tabular-nums">
                            {activeWindowIdx !== null && result.windows[activeWindowIdx]
                              ? `${formatTime(result.windows[activeWindowIdx].startSec)} · p = ${result.windows[activeWindowIdx].prob.toFixed(2)}`
                              : `Threshold: ${DEFAULT_THRESHOLD.toFixed(2)}`}
                          </span>
                        </div>
                        <div
                          className="grid gap-1 items-end h-14 px-2 py-1.5 rounded bg-brand-navy border border-console-border overflow-x-auto"
                          style={{
                            gridTemplateColumns: `repeat(${result.windows.length}, minmax(10px, 1fr))`,
                          }}
                        >
                          {result.windows.map((w) => {
                            const heightPct = Math.max(14, Math.round(w.prob * 100));
                            const flagged = w.prob >= DEFAULT_THRESHOLD;
                            const active = activeWindowIdx === w.idx;
                            return (
                              <button
                                key={w.idx}
                                type="button"
                                onClick={() => seekTo(w.startSec, w.idx)}
                                style={{ height: `${heightPct}%` }}
                                title={`${formatTime(w.startSec)} – ${formatTime(w.endSec)} · p = ${w.prob.toFixed(2)}`}
                                aria-label={`Jump to ${formatTime(w.startSec)}, probability ${w.prob.toFixed(2)}`}
                                className={`w-full rounded-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
                                  flagged
                                    ? active
                                      ? 'bg-verdict-violence-bright ring-2 ring-on-brand-navy'
                                      : 'bg-verdict-violence-bright opacity-85 hover:opacity-100'
                                    : active
                                      ? 'bg-verdict-safe-bright ring-2 ring-on-brand-navy'
                                      : 'bg-console-elevated hover:bg-accent-blue'
                                }`}
                              />
                            );
                          })}
                        </div>
                        <span className="font-body text-[12px] text-console-muted">
                          Click any bar to seek the video player to that temporal window.
                        </span>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="font-mono text-mono-sm text-console-muted tabular-nums">
                        3.0s windows · 16 frames (224×224)
                      </span>
                      <button
                        type="button"
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        {isAnalyzing ? (
                          <>
                            <span className="w-4 h-4 border-2 border-dark-on-primary border-t-transparent rounded-full animate-spin" />
                            <span>Scanning Clip...</span>
                          </>
                        ) : (
                          <>
                            <ScanSearch className="w-4 h-4" aria-hidden="true" />
                            <span>{result ? 'Re-Scan Clip' : 'Scan Video for Violence'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Honest Scope Note */}
            <div className="p-4 rounded-md bg-console-surface border border-console-border flex items-start gap-3">
              <Info className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-body text-body-sm text-console-muted">
                ThreatLens assists human reviewers by surfacing high-probability intervals from recorded footage. Fast contact sports, sudden camera pans, or crowded gatherings can occasionally trigger elevated scores—always verify flagged timestamps before acting.
              </p>
            </div>
          </div>

          {/* Right Column: Verdict, Probability & Flagged Segments (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-console-surface border border-console-border rounded-md overflow-hidden">
              <div className="bg-console-elevated border-b border-console-border px-gutter-md py-3 flex items-center justify-between gap-2">
                <h2 className="font-title text-title-md text-on-console-surface">
                  Analysis Report
                </h2>
                <span className="font-mono text-mono-sm text-console-muted">
                  VideoMAE
                </span>
              </div>

              <div className="p-gutter-md flex flex-col gap-gutter-md">
                {error && !isAnalyzing && (
                  <div
                    role="alert"
                    className="p-4 rounded bg-verdict-violence-dark-bg border border-verdict-violence-dark-border flex flex-col gap-3"
                  >
                    <div className="flex items-start gap-2.5 text-verdict-violence-console font-body text-body-sm">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {videoFile && (
                        <button
                          type="button"
                          onClick={handleAnalyze}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-verdict-violence text-on-verdict-violence font-label text-label-sm cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Retry</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setError('')}
                        className="px-3 py-1.5 rounded-sm border border-console-border text-console-muted hover:text-on-console-surface font-label text-label-sm cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="py-10 px-4 flex flex-col items-center justify-center text-center gap-3">
                    <div className="w-10 h-10 rounded-full border-2 border-console-border border-t-dark-primary animate-spin" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-on-console-surface">
                        Analyzing temporal windows
                      </h3>
                      <p className="font-body text-body-sm text-console-muted max-w-xs">
                        Extracting 16-frame sequences and computing per-window violence probabilities.
                      </p>
                    </div>
                  </div>
                )}

                {!result && !isAnalyzing && !error && (
                  <div className="py-12 px-4 flex flex-col items-center justify-center text-center gap-2">
                    <Video className="w-8 h-8 text-console-muted mb-1" aria-hidden="true" />
                    <h3 className="font-title text-title-md text-on-console-surface">
                      No scan report yet
                    </h3>
                    <p className="font-body text-body-sm text-console-muted max-w-xs">
                      {videoSrc
                        ? 'Select "Scan Video for Violence" to compute window probabilities and flagged segments.'
                        : 'Upload a surveillance clip on the left to inspect it.'}
                    </p>
                  </div>
                )}

                {result && !isAnalyzing && (
                  <>
                    {/* Verdict Banner */}
                    <div
                      className={`p-4 rounded border flex flex-col gap-2 ${
                        result.isViolent
                          ? 'bg-verdict-violence-dark-bg border-verdict-violence-dark-border'
                          : 'bg-verdict-safe-dark-bg border-verdict-safe-dark-border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {result.isViolent ? (
                            <AlertTriangle
                              className="w-5 h-5 text-verdict-violence-console"
                              aria-hidden="true"
                            />
                          ) : (
                            <CheckCircle2
                              className="w-5 h-5 text-verdict-safe-console"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`font-headline text-headline-md ${
                              result.isViolent
                                ? 'text-verdict-violence-console'
                                : 'text-verdict-safe-console'
                            }`}
                          >
                            {result.label.toUpperCase()}
                          </span>
                        </div>
                        <span className="font-mono text-mono-md text-on-brand-navy tabular-nums">
                          {result.confidencePct}%
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-console-elevated">
                        {result.summary}
                      </p>
                    </div>

                    {/* Probability Split Bar */}
                    <div className="p-3.5 rounded bg-brand-navy border border-console-border flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-on-console-surface">
                          Classification Probability
                        </span>
                        <span className="font-mono text-mono-sm text-console-muted tabular-nums">
                          Peak p = {result.maxProb.toFixed(2)}
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-sm bg-console-elevated overflow-hidden flex">
                        <div
                          className="h-full bg-verdict-violence-bright transition-all duration-surface-enter"
                          style={{ width: `${result.violencePct}%` }}
                        />
                        <div
                          className="h-full bg-verdict-safe-bright transition-all duration-surface-enter"
                          style={{ width: `${result.nonViolencePct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between font-mono text-mono-sm tabular-nums">
                        <span className="text-verdict-violence-console">
                          Violence: {result.violencePct}%
                        </span>
                        <span className="text-verdict-safe-console">
                          Non-violence: {result.nonViolencePct}%
                        </span>
                      </div>
                    </div>

                    {/* Flagged Timestamp Segments */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-label text-label-sm text-on-console-surface">
                          Flagged Timestamp Segments
                        </h3>
                        <span className="font-mono text-mono-sm text-console-muted tabular-nums">
                          {result.segments.length} interval{result.segments.length === 1 ? '' : 's'}
                        </span>
                      </div>

                      {result.segments.length > 0 ? (
                        <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-0.5">
                          {result.segments.map((seg, i) => (
                            <button
                              key={`${seg.startSec}-${seg.endSec}-${i}`}
                              type="button"
                              onClick={() => seekTo(seg.startSec)}
                              className="w-full px-3 py-2.5 rounded bg-verdict-violence-dark-bg border border-verdict-violence-dark-border hover:border-verdict-violence-bright transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
                            >
                              <div className="flex items-center gap-2">
                                <Play className="w-3.5 h-3.5 text-verdict-violence-console shrink-0" aria-hidden="true" />
                                <span className="font-mono text-mono-sm text-on-brand-navy tabular-nums">
                                  {formatTime(seg.startSec)} – {formatTime(seg.endSec)}
                                </span>
                              </div>
                              <span className="font-mono text-mono-sm text-verdict-violence-console tabular-nums">
                                Peak p = {seg.maxProb.toFixed(2)}
                              </span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="p-3 rounded bg-brand-navy border border-console-border font-body text-body-sm text-console-muted">
                          No intervals exceeded the violence alert threshold.
                        </div>
                      )}
                    </div>

                    {/* Technical Metrics Grid */}
                    <dl className="grid grid-cols-2 gap-2">
                      <div className="p-3 rounded bg-brand-navy border border-console-border flex flex-col gap-0.5">
                        <dt className="font-label text-[11px] text-console-muted">
                          Windows Analyzed
                        </dt>
                        <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">
                          {result.windowsAnalyzed}
                        </dd>
                      </div>
                      <div className="p-3 rounded bg-brand-navy border border-console-border flex flex-col gap-0.5">
                        <dt className="font-label text-[11px] text-console-muted">
                          Flagged Windows
                        </dt>
                        <dd
                          className={`font-mono text-mono-md tabular-nums ${
                            result.flaggedWindows > 0
                              ? 'text-verdict-violence-console'
                              : 'text-verdict-safe-console'
                          }`}
                        >
                          {result.flaggedWindows}
                        </dd>
                      </div>
                      <div className="p-3 rounded bg-brand-navy border border-console-border flex flex-col gap-0.5">
                        <dt className="font-label text-[11px] text-console-muted">
                          Max Window Score
                        </dt>
                        <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">
                          {result.maxProb.toFixed(2)}
                        </dd>
                      </div>
                      <div className="p-3 rounded bg-brand-navy border border-console-border flex flex-col gap-0.5">
                        <dt className="font-label text-[11px] text-console-muted">
                          Violence Ratio
                        </dt>
                        <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">
                          {result.violenceRatioPct}%
                        </dd>
                      </div>
                    </dl>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Session Scan Log */}
        <section className="bg-console-surface border border-console-border rounded-md overflow-hidden">
          <div className="bg-console-elevated border-b border-console-border px-gutter-md py-3 flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-on-console-surface">
              Session Review Log
            </h2>
            <span className="font-mono text-mono-sm text-console-muted tabular-nums">
              {sessionHistory.length} scan{sessionHistory.length === 1 ? '' : 's'} this session
            </span>
          </div>

          {sessionHistory.length === 0 ? (
            <div className="px-gutter-md py-6 font-body text-body-sm text-console-muted">
              Clips scanned during this session will appear here for quick side-by-side comparison. History clears when you refresh or sign out.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-console-border bg-brand-navy">
                    <th className="px-gutter-md py-2.5 font-label text-label-sm text-console-muted">
                      Clip
                    </th>
                    <th className="px-gutter-md py-2.5 font-label text-label-sm text-console-muted">
                      Verdict
                    </th>
                    <th className="px-gutter-md py-2.5 font-label text-label-sm text-console-muted">
                      Peak p
                    </th>
                    <th className="px-gutter-md py-2.5 font-label text-label-sm text-console-muted">
                      Flagged Windows
                    </th>
                    <th className="px-gutter-md py-2.5 font-label text-label-sm text-console-muted">
                      Intervals
                    </th>
                    <th className="px-gutter-md py-2.5 font-label text-label-sm text-console-muted">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-console-border">
                  {sessionHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-console-elevated/40 transition-colors">
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-on-console-surface">
                        {item.name}
                      </td>
                      <td className="px-gutter-md py-3">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-sm font-label text-[11px] border ${
                            item.isViolent
                              ? 'bg-verdict-violence-dark-bg border-verdict-violence-dark-border text-verdict-violence-console'
                              : 'bg-verdict-safe-dark-bg border-verdict-safe-dark-border text-verdict-safe-console'
                          }`}
                        >
                          {item.isViolent ? 'VIOLENCE' : 'NON-VIOLENCE'}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-on-console-surface tabular-nums">
                        {item.maxProb}
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-console-muted tabular-nums">
                        {item.flaggedWindows}/{item.windowsAnalyzed}
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-console-muted tabular-nums">
                        {item.segmentsCount}
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-console-muted tabular-nums">
                        {item.scannedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
