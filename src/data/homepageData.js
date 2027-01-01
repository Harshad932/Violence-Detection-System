export const HERO_WINDOWS = [
  { idx: 1, time: '00:00', prob: 0.08, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 2, time: '00:03', prob: 0.11, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 3, time: '00:06', prob: 0.12, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 4, time: '00:09', prob: 0.10, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 5, time: '00:12', prob: 0.92, verdict: 'Violence', seg: 'seg-1' },
  { idx: 6, time: '00:14', prob: 0.94, verdict: 'Violence', seg: 'seg-1' },
  { idx: 7, time: '00:16', prob: 0.91, verdict: 'Violence', seg: 'seg-1' },
  { idx: 8, time: '00:18', prob: 0.21, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 9, time: '00:21', prob: 0.14, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 10, time: '00:24', prob: 0.16, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 11, time: '00:28', prob: 0.91, verdict: 'Violence', seg: 'seg-2' },
  { idx: 12, time: '00:31', prob: 0.90, verdict: 'Violence', seg: 'seg-2' },
  { idx: 13, time: '00:35', prob: 0.13, verdict: 'Non-violence', seg: 'seg-3' },
  { idx: 14, time: '00:39', prob: 0.09, verdict: 'Non-violence', seg: 'seg-3' },
];

export const HERO_SEGMENTS = [
  {
    id: 'seg-1',
    targetIdx: 6,
    range: '00:12 – 00:18',
    verdict: 'VIOLENCE',
    isViolent: true,
    peak: '0.94',
  },
  {
    id: 'seg-2',
    targetIdx: 11,
    range: '00:28 – 00:32',
    verdict: 'VIOLENCE',
    isViolent: true,
    peak: '0.91',
  },
  {
    id: 'seg-3',
    targetIdx: 2,
    range: '00:00 – 00:12',
    verdict: 'NON-VIOLENCE',
    isViolent: false,
    peak: '0.12',
  },
];

export const FILMSTRIP_FRAMES = [
  {
    src: '/images/cctv_campus_entrance.jpg',
    alt: 'Frame window 00:00 to 00:03 calm entrance',
    badge: '00:03 · 0.08',
    caption: 'Normal entry',
    flagged: false,
    barHeightClass: 'h-3',
  },
  {
    src: '/images/cctv_courtyard_normal.jpg',
    alt: 'Frame window 00:03 to 00:06 courtyard walking',
    badge: '00:06 · 0.11',
    caption: 'Students walking',
    flagged: false,
    barHeightClass: 'h-4',
  },
  {
    src: '/images/cctv_facility_loading.jpg',
    alt: 'Frame window 00:06 to 00:09 calm perimeter',
    badge: '00:09 · 0.14',
    caption: 'Calm perimeter',
    flagged: false,
    barHeightClass: 'h-5',
  },
  {
    src: '/images/cctv_corridor_incident.jpg',
    alt: 'Frame window 00:12 to 00:15 altercation flagged',
    badge: '00:12 · 0.92',
    caption: 'Altercation starts',
    flagged: true,
    barHeightClass: 'h-12',
  },
  {
    src: '/images/cctv_street_altercation.jpg',
    alt: 'Frame window 00:15 to 00:18 peak violence',
    badge: '00:15 · 0.94',
    caption: 'Peak incident',
    flagged: true,
    barHeightClass: 'h-14',
  },
  {
    src: '/images/cctv_courtyard_normal.jpg',
    alt: 'Frame window 00:18 to 00:21 normal activity resumed',
    badge: '00:21 · 0.16',
    caption: 'Normal resumed',
    flagged: false,
    barHeightClass: 'h-5',
  },
];

export const DETECTION_CLASSES = [
  {
    image: '/images/cctv_street_altercation.jpg',
    alt: 'Street surveillance scene showing physical altercation',
    badge: 'VIOLENCE · FLAGGED',
    badgeStyle: 'bg-verdict-violence text-on-verdict-violence',
    borderStyle: 'border-verdict-violence-dark-border',
    title: 'Physical Altercations',
    description:
      'Fights, assaults, shoving, grabbing, and forced takedowns sustained across 16-frame temporal windows.',
  },
  {
    image: '/images/cctv_campus_entrance.jpg',
    alt: 'Calm campus entrance with students walking',
    badge: 'NON-VIOLENCE · NORMAL',
    badgeStyle: 'bg-verdict-safe text-on-verdict-safe',
    borderStyle: 'border-verdict-safe-dark-border',
    title: 'Routine Activity',
    description:
      'Walking through corridors, greetings, handshakes, carrying bags, and normal campus or facility crowd flow.',
  },
  {
    image: '/images/cctv_sports_edge_case.jpg',
    alt: 'High-contact sports tackle edge case',
    badge: 'EDGE CASE · HUMAN REVIEW',
    badgeStyle:
      'bg-verdict-caution-dark-bg border border-verdict-caution-dark-border text-verdict-caution-console',
    borderStyle: 'border-verdict-caution-dark-border',
    title: 'High-Contact Sports',
    description:
      'Sports tackles and rough play can resemble altercations visually. ThreatLens flags timestamps for human review rather than automated enforcement.',
  },
];

export const USE_CASES = [
  {
    image: '/images/cctv_courtyard_normal.jpg',
    alt: 'Campus courtyard camera view',
    title: 'Campus Security',
    description: 'Quickly triage reported hallway and courtyard recordings.',
  },
  {
    image: '/images/cctv_facility_loading.jpg',
    alt: 'Commercial facility loading bay',
    title: 'Commercial Facilities',
    description: 'Inspect loading bays and perimeter clips without manual scrubbing.',
  },
  {
    image: '/images/cctv_corridor_incident.jpg',
    alt: 'Post-incident video audit frame',
    title: 'Post-Incident Audit',
    description: 'Verify exact MM:SS segments with recorded probability scores.',
  },
];

export const STACK_ITEMS = [
  {
    label: 'WEB UI',
    title: 'React + Vite + Tailwind',
    detail: 'Home, Auth, & Detection Workspace',
  },
  {
    label: 'AUTH & API',
    title: 'Spring Boot + PostgreSQL',
    detail: 'Java 21, BCrypt, JWT, /predict proxy',
  },
  {
    label: 'VIDEO SERVING',
    title: 'FastAPI + OpenCV',
    detail: 'PyTorch, 3.0s windowing, segment merge',
  },
  {
    label: 'CLASSIFIER',
    title: 'Fine-tuned VideoMAE',
    detail: '16-frame 224×224 · Real Life Violence dataset',
  },
];
