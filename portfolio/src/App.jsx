import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import profileImg from './image/118898729.png';

/* ============================================================================
   PORTFOLIO DATA (Structured from CV)
   ============================================================================ */
const PROFILE = {
  name: 'HOANG MAI TUAN HIEP',
  handle: 'hiep@uet',
  tagline: 'Computer Science Student @ UET-VNU  |  AI Engineering & Computer Vision',
  status: 'open to AI/ML internships',
  shortIntro:
    'Building end-to-end deep learning pipelines (TensorFlow/Keras, ONNX Runtime) and full-stack generative AI applications. Focused on turning ML research into fast, reliable, production-ready software.',
  objective:
    'Computer Science student at UET–VNU (GPA: 3.50) focused on AI Engineering, Computer Vision, and full-stack ML deployment. Experienced in building end-to-end deep learning pipelines with TensorFlow/Keras and ONNX Runtime, integrating generative AI models (Google Gemini API, Stable Diffusion XL) into React/TypeScript web applications, and developing networked Java and web-automation systems. Seeking an AI/ML Engineering internship or entry-level role to build scalable, production-ready intelligent software.',
  location: 'Hanoi, Vietnam',
  email: 'hoangmaituanhiep@gmail.com',
  phone: '(+84) 38 901 5304',
  github: 'https://github.com/hoangmaituanhiep',
  leetcode: 'https://leetcode.com/u/hoangmaituanhiep/',
  education: {
    school: 'University of Engineering and Technology – VNU (UET – VNU)',
    location: 'Hanoi, Vietnam',
    degree: 'B.S. in Computer Science',
    gpa: '3.50',
    period: '2025 – Present',
  },
  experience: [
    {
      role: 'Intelligent Software Engineering',
      org: 'UET, VNU',
      period: '06/2026 – 09/2026',
      bullets: [
        'Studied core Machine Learning and Deep Learning concepts, data preprocessing workflows, and model evaluation practices.',
        'Applied Machine Learning techniques to process real-world datasets and solve practical software engineering problems.',
      ],
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'C++', 'Java', 'TypeScript'],
    },
    {
      category: 'AI / ML & CV',
      items: [
        'Machine Learning',
        'Deep Learning',
        'TensorFlow',
        'Keras',
        'ONNX',
        'ONNX Runtime',
        'tf2onnx',
        'OpenCV',
        'NumPy',
        'Pandas',
        'scikit-learn',
        'TensorBoard',
        'Google Gemini API',
        'Stable Diffusion XL',
      ],
    },
    {
      category: 'Web, Backend & DB',
      items: [
        'React 19',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'REST API',
        'Supabase (PostgreSQL, Auth, Row Level Security)',
        'SQLite (Beginner)',
      ],
    },
    {
      category: 'Tools & Foundations',
      items: [
        'Linux (Beginner)',
        'JavaFX',
        'JUnit',
        'Logback',
        'Git/GitHub',
        'Competitive Programming',
      ],
    },
  ],
};

const PROJECTS = [
  {
    key: 'facial',
    index: '01',
    title: 'Facial Expression Detection',
    categories: ['ai / ml'],
    github: 'https://github.com/hoangmaituanhiep/FacialExpressionDetection',
    metrics: [
      '35,485 images (FERPlus)',
      '81.38% val acc',
      '80.37% test acc',
      '0.706 macro-F1',
      'ONNX opset 17',
    ],
    bullets: [
      'Built an end-to-end 8-class facial expression recognition system trained on FERPlus (35,485 filtered images across train/val/test) using TensorFlow/Keras on a Colab T4 GPU, addressing class imbalance with clipped inverse-square-root class weights and on-the-fly spatial augmentations.',
      'Benchmarked a custom CNN baseline against EfficientNetB0, ResNet50V2, and MobileNetV2 via two-stage transfer learning (AdamW, frozen-BatchNorm fine-tuning, EarlyStopping, ReduceLROnPlateau), selecting MobileNetV2 (0.706 validation macro-F1) and achieving 81.38% validation and 80.37% test accuracy.',
      'Exported an inference-only graph to ONNX (opset 17) via tf2onnx and deployed a real-time OpenCV + ONNX Runtime webcam application featuring Haar Cascade face detection, a live 8-class confidence HUD, and a dynamic reaction-panel UI.',
    ],
    stack: [
      'Python',
      'TensorFlow',
      'Keras',
      'ONNX',
      'tf2onnx',
      'ONNX Runtime',
      'OpenCV',
      'NumPy',
      'Pandas',
      'scikit-learn',
      'TensorBoard',
    ],
  },
  {
    key: 'viestyle',
    index: '02',
    title: 'AI-Powered Vietnamese Traditional Outfit Recommendation Platform (VieStyle)',
    categories: ['ai / ml', 'fullstack'],
    github: 'https://github.com/hoangmaituanhiep/VieStyle',
    metrics: ['Google Gemini API', 'Self-hosted SDXL', 'React 19 + TS', 'Supabase RLS'],
    bullets: [
      'Integrated the Google Gemini API to generate personalized traditional outfit recommendations, cultural explanations, and styling tips.',
      'Built a mini virtual studio generating visual outfit previews using a self-hosted Stable Diffusion XL backend exposed via Google Colab and Ngrok.',
      'Managed authentication and application data with Supabase PostgreSQL, Supabase Auth, Row Level Security (RLS), and database indexing.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Google Gemini API',
      'Stable Diffusion XL',
      'Supabase PostgreSQL',
      'Google Colab',
      'Ngrok',
    ],
  },
  {
    key: 'auction',
    index: '03',
    title: 'Auction-App — LAN Network Online Access',
    categories: ['systems'],
    github: 'https://github.com/hoangmaituanhiep/Auction-App.git',
    metrics: ['Multi-client Sockets', 'Real-time JavaFX', 'REST API + SQLite', 'JUnit + Logback'],
    bullets: [
      'Developed a real-time multi-client auction application using JavaFX and client-server socket communication with live GUI updates and bidding history visualization.',
      'Implemented REST API integration and SQLite database management, with automated testing and logging via JUnit and Logback.',
    ],
    stack: ['Java', 'JavaFX', 'Client-Server Sockets', 'REST API', 'SQLite', 'JUnit', 'Logback'],
  },
  {
    key: 'vnu',
    index: '04',
    title: 'Script for Auto-Registering Classes in VNU',
    categories: ['systems'],
    github: 'https://github.com/hoangmaituanhiep/Script-for-enrolling-classes-in-VNU',
    metrics: ['Hidden API Crawling', 'Session Auth', 'Interval Polling', 'HTML Parser'],
    bullets: [
      'Investigated hidden web endpoints and crawled enrollment data via authenticated API requests using session cookies.',
      'Parsed HTML pages to extract class schedules and enrollment statuses into readable text files, supporting search by class name/ID and interval-based real-time class monitoring.',
    ],
    stack: ['Python', 'Session Cookies', 'REST/HTTP', 'HTML Parsing', 'CLI Automation'],
  },
];

const ROUTES = [
  { id: 'welcome', label: '~', hash: '#/', path: '~', pwd: '/home/hiep', desc: 'Landing & terminal overview' },
  { id: 'about', label: './about', hash: '#/about', path: '~/about', pwd: '/home/hiep/about', desc: 'Objective, education, experience & skills' },
  { id: 'projects', label: './projects', hash: '#/projects', path: '~/projects', pwd: '/home/hiep/projects', desc: 'AI/ML, full-stack & systems engineering work' },
  { id: 'contact', label: './contact', hash: '#/contact', path: '~/contact', pwd: '/home/hiep/contact', desc: 'Links, direct contact & CV download' },
];

const BASE_COMMANDS = ['cd', 'ls', 'pwd', 'whoami', 'cat', 'open', 'help', 'clear'];
const CD_TARGETS = ['~', './about', './projects', './contact'];
const CAT_TARGETS = ['facial', 'viestyle', 'auction', 'vnu'];
const OPEN_TARGETS = ['github', 'leetcode', 'email'];

/* ============================================================================
   UTILITIES
   ============================================================================ */
function parseHashToRoute(hash) {
  const cleaned = (hash || '').replace(/^#\/?/, '').toLowerCase().trim();
  if (cleaned === 'about') return 'about';
  if (cleaned === 'projects') return 'projects';
  if (cleaned === 'contact') return 'contact';
  return 'welcome';
}

function generateMarkdownCV() {
  const skillLines = PROFILE.skills
    .map((s) => `- **${s.category}:** ${s.items.join(', ')}`)
    .join('\n');

  const expLines = PROFILE.experience
    .map(
      (e) =>
        `### ${e.role} — ${e.org} (${e.period})\n` +
        e.bullets.map((b) => `- ${b}`).join('\n')
    )
    .join('\n\n');

  const projLines = PROJECTS.map(
    (p) =>
      `### ${p.title}\n` +
      `- **GitHub:** ${p.github}\n` +
      `- **Key Metrics:** ${p.metrics.join(' | ')}\n` +
      p.bullets.map((b) => `- ${b}`).join('\n') +
      `\n- **Tech Stack:** ${p.stack.join(', ')}`
  ).join('\n\n');

  return `# ${PROFILE.name}
Computer Science Student at UET–VNU | GPA: ${PROFILE.education.gpa}
${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}
GitHub: ${PROFILE.github} | LeetCode: ${PROFILE.leetcode}

## Objective
${PROFILE.objective}

## Education
**${PROFILE.education.school}** — ${PROFILE.education.location}
${PROFILE.education.degree} | GPA: ${PROFILE.education.gpa} | ${PROFILE.education.period}

## Technical Skills
${skillLines}

## Experience
${expLines}

## Projects
${projLines}
`;
}

function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // Fall back to execCommand below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch (_) {
    return false;
  }
}

/* ============================================================================
   SUB-COMPONENTS: PAGES
   ============================================================================ */

/** Page 1: ~ (Welcome) */
function WelcomeView({ onNavigate, onFocusCli }) {
  const [typedText, setTypedText] = useState('');
  const fullTagline = PROFILE.tagline;

  useEffect(() => {
    let index = 0;
    setTypedText('');
    const interval = setInterval(() => {
      index += 1;
      setTypedText(fullTagline.slice(0, index));
      if (index >= fullTagline.length) {
        clearInterval(interval);
      }
    }, 24);
    return () => clearInterval(interval);
  }, [fullTagline]);

  const directoryEntries = ROUTES.filter((r) => r.id !== 'welcome');

  return (
    <section className="route-enter py-6 sm:py-12 space-y-8">
      {/* Compact Terminal Identity Block */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded border border-[#1f252b] bg-[#101317] text-xs text-[#8b949e]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3fb950]" />
          </span>
          <span className="text-[#e6edf3]">{PROFILE.status}</span>
        </div>

        <div>
          <img
            src={profileImg}
            alt={PROFILE.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border border-[#1f252b]"
          />
        </div>

        <p className="max-w-2xl text-xs sm:text-[13.5px] leading-relaxed text-[#8b949e]">
          {PROFILE.shortIntro}
        </p>
      </div>

      {/* Directory Listing (ls -la ~/) */}
      <div className="rounded-md border border-[#1f252b] bg-[#101317] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#1f252b] flex items-center justify-between text-xs text-[#8b949e]">
          <span>
            <span className="text-[#3fb950]">$</span> ls -la ~/
          </span>
          <span className="text-[11px] text-[#8b949e]/70">total 3 directories</span>
        </div>

        <div className="divide-y divide-[#1f252b]">
          {directoryEntries.map((dir) => (
            <button
              key={dir.id}
              type="button"
              onClick={() => onNavigate(dir.id)}
              className="w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 hover:bg-[#161b22] transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3 text-xs sm:text-[13px]">
                <span className="text-[#8b949e]/60 hidden sm:inline">drwxr-xr-x</span>
                <span className="text-[#4ade80] font-semibold group-hover:underline">
                  {dir.label}/
                </span>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-[#8b949e]">
                <span>{dir.desc}</span>
                <span className="text-[#3fb950] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Subtle CLI Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8b949e]">
        <button
          type="button"
          onClick={onFocusCli}
          className="text-left hover:text-[#e6edf3] transition-colors cursor-pointer"
        >
          Tip: use the terminal below — try{' '}
          <code className="px-1.5 py-0.5 rounded bg-[#101317] border border-[#1f252b] text-[#e6edf3]">
            cd ./projects
          </code>{' '}
          or press{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#101317] border border-[#1f252b] text-[#4ade80]">
            Tab
          </kbd>
        </button>
        <span className="text-[11px] text-[#8b949e]/70">
          press <kbd className="px-1 py-0.5 rounded border border-[#1f252b] text-[#e6edf3]">/</kbd> to focus shell
        </span>
      </div>
    </section>
  );
}

/** Page 2: ./about */
function AboutView() {
  return (
    <section className="route-enter py-4 sm:py-6 space-y-8">
      {/* Objective */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] flex items-center gap-2">
          <span className="text-[#3fb950]">##</span>
          <span>objective</span>
        </h2>
        <div className="rounded-md border border-[#1f252b] bg-[#101317] p-4 sm:p-5">
          <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#e6edf3]">
            {PROFILE.objective}
          </p>
        </div>
      </div>

      {/* Education */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] flex items-center gap-2">
          <span className="text-[#3fb950]">##</span>
          <span>education</span>
        </h2>
        <div className="rounded-md border border-[#1f252b] bg-[#101317] p-4 sm:p-5 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="text-sm font-semibold text-[#e6edf3]">
              {PROFILE.education.school}
            </h3>
            <span className="text-xs text-[#8b949e]">{PROFILE.education.location}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs sm:text-[13px] text-[#8b949e]">
            <span>
              {PROFILE.education.degree}
              <span className="mx-2 text-[#1f252b]">|</span>
              GPA: <span className="text-[#4ade80] font-semibold">{PROFILE.education.gpa}</span>
            </span>
            <span className="text-[#4ade80]">{PROFILE.education.period}</span>
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] flex items-center gap-2">
          <span className="text-[#3fb950]">##</span>
          <span>experience</span>
        </h2>
        {PROFILE.experience.map((exp, idx) => (
          <div
            key={idx}
            className="rounded-md border border-[#1f252b] bg-[#101317] p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h3 className="text-sm font-semibold text-[#e6edf3]">
                {exp.role} — {exp.org}
              </h3>
              <span className="text-xs text-[#4ade80]">[{exp.period}]</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#8b949e]">
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex gap-2.5 leading-relaxed">
                  <span className="text-[#3fb950] select-none">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Technical Skills */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] flex items-center gap-2">
          <span className="text-[#3fb950]">##</span>
          <span>skills</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PROFILE.skills.map((group) => (
            <div
              key={group.category}
              className="rounded-md border border-[#1f252b] bg-[#101317] p-4 space-y-2.5"
            >
              <div className="text-xs font-semibold text-[#4ade80]">
                {group.category}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded text-[11px] bg-[#0a0c0e] border border-[#1f252b] text-[#e6edf3]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Page 3: ./projects */
function ProjectsView({ highlightedProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = useMemo(() => {
    const countFor = (cat) =>
      cat === 'all'
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.categories.includes(cat)).length;

    return [
      { id: 'all', label: 'all', count: countFor('all') },
      { id: 'ai / ml', label: 'ai / ml', count: countFor('ai / ml') },
      { id: 'fullstack', label: 'fullstack', count: countFor('fullstack') },
      { id: 'systems', label: 'systems', count: countFor('systems') },
    ];
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  useEffect(() => {
    if (highlightedProject) {
      setActiveFilter('all');
    }
  }, [highlightedProject]);

  return (
    <section className="route-enter py-4 sm:py-6 space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] flex items-center gap-2">
          <span className="text-[#3fb950]">##</span>
          <span>projects</span>
        </h2>

        <div className="flex flex-wrap items-center gap-1.5 text-xs" role="tablist" aria-label="Project categories">
          {filters.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#3fb950] bg-[#3fb950]/10 text-[#4ade80]'
                    : 'border-[#1f252b] bg-[#101317] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#30363d]'
                }`}
              >
                [{f.label} ({f.count})]
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Cards (Pure text + structured metrics) */}
      <div className="space-y-4">
        {visibleProjects.map((project) => {
          const isHighlighted = highlightedProject === project.key;
          return (
            <article
              key={project.key}
              id={`project-${project.key}`}
              className={`rounded-md border bg-[#101317] p-4 sm:p-5 space-y-3.5 transition-colors ${
                isHighlighted
                  ? 'border-[#4ade80] ring-1 ring-[#4ade80]/40'
                  : 'border-[#1f252b] hover:border-[#30363d]'
              }`}
            >
              {/* Title + Category + GitHub Link */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#3fb950] font-semibold">
                      {project.index}.
                    </span>
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#e6edf3]">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10.5px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#0a0c0e] border border-[#1f252b] text-[#8b949e]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#8b949e] hover:text-[#4ade80] transition-colors shrink-0"
                >
                  [github ↗]
                </a>
              </div>

              {/* Quantitative & Technical Metrics Strip */}
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {project.metrics.map((metric, idx) => (
                  <span
                    key={metric}
                    className={`px-2 py-0.5 rounded border ${
                      idx < 2
                        ? 'border-[#3fb950]/40 bg-[#3fb950]/10 text-[#4ade80]'
                        : 'border-[#1f252b] bg-[#0a0c0e] text-[#e6edf3]'
                    }`}
                  >
                    {metric}
                  </span>
                ))}
              </div>

              {/* Engineering Bullets */}
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#8b949e]">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5 leading-relaxed">
                    <span className="text-[#3fb950]/80 select-none">-</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Tags */}
              <div className="pt-2.5 border-t border-[#1f252b] flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-[#8b949e]/85">
                {project.stack.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span>{tech}</span>
                    {idx < project.stack.length - 1 && (
                      <span className="text-[#30363d]">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Page 4: ./contact */
function ContactView() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (key, value) => {
    if (copyToClipboard(value)) {
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    }
  };

  const handleDownloadMarkdownCV = () => {
    const mdContent = generateMarkdownCV();
    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Hoang_Mai_Tuan_Hiep_CV.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintCV = () => {
    window.print();
  };

  return (
    <section className="route-enter py-4 sm:py-6 space-y-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b949e] flex items-center gap-2">
        <span className="text-[#3fb950]">##</span>
        <span>contact</span>
      </h2>

      {/* Key-Value Terminal Contact Card */}
      <div className="rounded-md border border-[#1f252b] bg-[#101317] divide-y divide-[#1f252b] text-xs sm:text-[13px]">
        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[#8b949e] w-28 shrink-0">location</span>
          <span className="text-[#e6edf3] flex-1">{PROFILE.location}</span>
        </div>

        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[#8b949e] w-28 shrink-0">email</span>
          <div className="flex-1 flex flex-wrap items-center justify-between gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#e6edf3] hover:text-[#4ade80] transition-colors break-all"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => handleCopy('email', PROFILE.email)}
              className={`px-2 py-0.5 rounded border text-[11px] transition-colors cursor-pointer ${
                copiedKey === 'email'
                  ? 'border-[#3fb950] text-[#4ade80] bg-[#3fb950]/10'
                  : 'border-[#1f252b] bg-[#0a0c0e] text-[#8b949e] hover:text-[#e6edf3]'
              }`}
            >
              {copiedKey === 'email' ? 'copied!' : '[copy]'}
            </button>
          </div>
        </div>

        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[#8b949e] w-28 shrink-0">phone</span>
          <div className="flex-1 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#e6edf3]">{PROFILE.phone}</span>
            <button
              type="button"
              onClick={() => handleCopy('phone', PROFILE.phone)}
              className={`px-2 py-0.5 rounded border text-[11px] transition-colors cursor-pointer ${
                copiedKey === 'phone'
                  ? 'border-[#3fb950] text-[#4ade80] bg-[#3fb950]/10'
                  : 'border-[#1f252b] bg-[#0a0c0e] text-[#8b949e] hover:text-[#e6edf3]'
              }`}
            >
              {copiedKey === 'phone' ? 'copied!' : '[copy]'}
            </button>
          </div>
        </div>

        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[#8b949e] w-28 shrink-0">github</span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4ade80] hover:underline flex-1 break-all"
          >
            {PROFILE.github} ↗
          </a>
        </div>

        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[#8b949e] w-28 shrink-0">leetcode</span>
          <a
            href={PROFILE.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4ade80] hover:underline flex-1 break-all"
          >
            {PROFILE.leetcode} ↗
          </a>
        </div>
      </div>

      {/* Resume / CV Download Block */}
      <div className="rounded-md border border-[#1f252b] bg-[#101317] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#e6edf3]">
            resume / cv
          </span>
          <span className="text-[11px] text-[#8b949e]">updated 2026</span>
        </div>
        <p className="text-xs text-[#8b949e] leading-relaxed">
          Download a structured Markdown copy of my resume or open a clean monochrome print/PDF layout.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleDownloadMarkdownCV}
            className="px-3 py-1.5 rounded border border-[#3fb950]/50 bg-[#3fb950]/10 text-xs text-[#4ade80] hover:bg-[#3fb950]/20 transition-colors cursor-pointer"
          >
            [download CV (.md)]
          </button>
          <button
            type="button"
            onClick={handlePrintCV}
            className="px-3 py-1.5 rounded border border-[#1f252b] bg-[#0a0c0e] text-xs text-[#8b949e] hover:text-[#e6edf3] hover:border-[#30363d] transition-colors cursor-pointer"
          >
            [print / save pdf]
          </button>
        </div>
      </div>
    </section>
  );
}

/** Hidden Monochrome Print-Only Resume Layout (used by window.print()) */
function PrintResumeView() {
  return (
    <div className="hidden print:block text-black bg-white p-0 text-[10pt] leading-snug font-sans">
      <div className="text-center border-b border-black pb-2 mb-3">
        <h1 className="text-xl font-bold tracking-wide">{PROFILE.name}</h1>
        <p className="text-[9.5pt]">
          {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
        </p>
        <p className="text-[9pt]">
          GitHub: {PROFILE.github} · LeetCode: {PROFILE.leetcode}
        </p>
      </div>

      <div className="mb-3">
        <h2 className="text-[11pt] font-bold uppercase border-b border-black mb-1">Objective</h2>
        <p className="text-[9.5pt]">{PROFILE.objective}</p>
      </div>

      <div className="mb-3">
        <h2 className="text-[11pt] font-bold uppercase border-b border-black mb-1">Education</h2>
        <div className="flex justify-between font-semibold text-[9.5pt]">
          <span>{PROFILE.education.school}</span>
          <span>{PROFILE.education.location}</span>
        </div>
        <div className="flex justify-between text-[9.5pt]">
          <span>{PROFILE.education.degree} | GPA: {PROFILE.education.gpa}</span>
          <span>{PROFILE.education.period}</span>
        </div>
      </div>

      <div className="mb-3">
        <h2 className="text-[11pt] font-bold uppercase border-b border-black mb-1">Technical Skills</h2>
        {PROFILE.skills.map((s) => (
          <p key={s.category} className="text-[9.5pt] mb-0.5">
            <strong>{s.category}:</strong> {s.items.join(', ')}
          </p>
        ))}
      </div>

      <div className="mb-3">
        <h2 className="text-[11pt] font-bold uppercase border-b border-black mb-1">Experience</h2>
        {PROFILE.experience.map((e, idx) => (
          <div key={idx}>
            <div className="flex justify-between font-semibold text-[9.5pt]">
              <span>{e.role} — {e.org}</span>
              <span>{e.period}</span>
            </div>
            <ul className="list-disc pl-5 text-[9.5pt]">
              {e.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-[11pt] font-bold uppercase border-b border-black mb-1">Projects</h2>
        {PROJECTS.map((p) => (
          <div key={p.key} className="mb-2">
            <div className="flex justify-between font-semibold text-[9.5pt]">
              <span>{p.title}</span>
              <span className="font-normal text-[8.5pt]">{p.github}</span>
            </div>
            <ul className="list-disc pl-5 text-[9.5pt]">
              {p.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN APPLICATION COMPONENT
   ============================================================================ */
export default function App() {
  const [route, setRoute] = useState(() => parseHashToRoute(window.location.hash));
  const [highlightedProject, setHighlightedProject] = useState(null);

  // CLI State
  const [cliInput, setCliInput] = useState('');
  const [cliLogs, setCliLogs] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [suggestionIdx, setSuggestionIdx] = useState(0);
  const [suggestionsDismissed, setSuggestionsDismissed] = useState(false);

  const cliInputRef = useRef(null);
  const drawerEndRef = useRef(null);

  const currentRouteObj = useMemo(
    () => ROUTES.find((r) => r.id === route) || ROUTES[0],
    [route]
  );

  // Sync with browser hash changes (Back/Forward)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll drawer to bottom when new logs arrive
  useEffect(() => {
    if (drawerOpen && drawerEndRef.current) {
      drawerEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [cliLogs, drawerOpen]);

  // Global '/' shortcut to focus CLI input
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const isInputFocused = tag === 'INPUT' || tag === 'TEXTAREA';
      if (e.key === '/' && !isInputFocused && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        cliInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((targetRouteId) => {
    const target = ROUTES.find((r) => r.id === targetRouteId) || ROUTES[0];
    setRoute(target.id);
    if (window.location.hash !== target.hash) {
      window.location.hash = target.hash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const focusCli = useCallback(() => {
    cliInputRef.current?.focus();
  }, []);

  /* --------------------------------------------------------------------------
     Real-time Tab Autocomplete Calculation
     -------------------------------------------------------------------------- */
  const autocomplete = useMemo(() => {
    if (suggestionsDismissed) return { items: [], prefix: '' };
    const raw = cliInput;
    const trimmedStart = raw.trimStart();
    if (!trimmedStart) return { items: [], prefix: '' };

    const lower = trimmedStart.toLowerCase();

    // Case 1: "cd" or "cd <partial>"
    if (lower === 'cd' || lower.startsWith('cd ')) {
      const arg = lower === 'cd' ? '' : trimmedStart.slice(3).trimStart().toLowerCase();
      const matches = CD_TARGETS.filter((t) => {
        if (!arg) return true;
        return t.startsWith(arg) || t.replace('./', '').startsWith(arg);
      });
      return {
        items: matches.map((m) => ({ label: m, full: `cd ${m}` })),
        prefix: 'cd ',
      };
    }

    // Case 2: "cat" or "cat <partial>"
    if (lower === 'cat' || lower.startsWith('cat ')) {
      const arg = lower === 'cat' ? '' : trimmedStart.slice(4).trimStart().toLowerCase();
      const matches = CAT_TARGETS.filter((t) => !arg || t.startsWith(arg));
      return {
        items: matches.map((m) => ({ label: m, full: `cat ${m}` })),
        prefix: 'cat ',
      };
    }

    // Case 3: "open" or "open <partial>"
    if (lower === 'open' || lower.startsWith('open ')) {
      const arg = lower === 'open' ? '' : trimmedStart.slice(5).trimStart().toLowerCase();
      const matches = OPEN_TARGETS.filter((t) => !arg || t.startsWith(arg));
      return {
        items: matches.map((m) => ({ label: m, full: `open ${m}` })),
        prefix: 'open ',
      };
    }

    // Case 4: Partial base command
    if (!lower.includes(' ')) {
      const matches = BASE_COMMANDS.filter((c) => c.startsWith(lower) && c !== lower);
      return {
        items: matches.map((m) => ({
          label: m,
          full: m === 'cd' || m === 'cat' || m === 'open' ? `${m} ` : m,
        })),
        prefix: '',
      };
    }

    return { items: [], prefix: '' };
  }, [cliInput, suggestionsDismissed]);

  // Reset highlighted suggestion index when input changes
  useEffect(() => {
    setSuggestionIdx(0);
  }, [cliInput]);

  // Inline ghost completion preview for the active suggestion
  const ghostText = useMemo(() => {
    if (!autocomplete.items.length || !cliInput) return '';
    const active = autocomplete.items[suggestionIdx % autocomplete.items.length];
    if (!active) return '';
    if (active.full.toLowerCase().startsWith(cliInput.toLowerCase())) {
      return active.full.slice(cliInput.length);
    }
    return '';
  }, [autocomplete.items, suggestionIdx, cliInput]);

  const appendLog = useCallback((cmd, outputLines) => {
    setCliLogs((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        prompt: `${PROFILE.handle}:${currentRouteObj.path}$`,
        cmd,
        output: outputLines,
      },
    ]);
    setDrawerOpen(true);
  }, [currentRouteObj.path]);

  /* --------------------------------------------------------------------------
     Command Execution Engine
     -------------------------------------------------------------------------- */
  const executeCommand = useCallback(
    (rawCmd) => {
      const cmd = rawCmd.trim();
      if (!cmd) return;

      setHistory((prev) => (prev[prev.length - 1] === cmd ? prev : [...prev, cmd]));
      setHistoryIdx(-1);

      const lower = cmd.toLowerCase();
      const parts = lower.split(/\s+/);
      const base = parts[0];
      const arg = parts.slice(1).join(' ');

      if (lower === 'clear') {
        setCliLogs([]);
        setDrawerOpen(false);
        return;
      }

      if (base === 'cd') {
        if (!arg || arg === '~' || arg === '/' || arg === '..') {
          navigate('welcome');
          appendLog(cmd, ['-> navigated to ~ (welcome)']);
          return;
        }
        const normalized = arg.replace(/^\.\//, '').replace(/\/$/, '');
        if (['about', 'projects', 'contact'].includes(normalized)) {
          navigate(normalized);
          appendLog(cmd, [`-> navigated to ./${normalized}`]);
          return;
        }
        appendLog(cmd, [`cd: no such directory: ${arg}. Try: ~, ./about, ./projects, ./contact`]);
        return;
      }

      if (lower === 'ls') {
        if (route === 'projects') {
          appendLog(
            cmd,
            PROJECTS.map((p) => `[${p.index}] ${p.key.padEnd(9, ' ')} — ${p.title}`)
          );
        } else if (route === 'contact') {
          appendLog(cmd, [
            `email    -> ${PROFILE.email}`,
            `phone    -> ${PROFILE.phone}`,
            `github   -> ${PROFILE.github}`,
            `leetcode -> ${PROFILE.leetcode}`,
          ]);
        } else {
          appendLog(cmd, [
            'drwxr-xr-x  ./about     — objective, education, experience & skills',
            'drwxr-xr-x  ./projects  — AI/ML, full-stack & systems work',
            'drwxr-xr-x  ./contact   — links, direct contact & CV download',
          ]);
        }
        return;
      }

      if (lower === 'pwd') {
        appendLog(cmd, [currentRouteObj.pwd]);
        return;
      }

      if (lower === 'whoami') {
        appendLog(cmd, [
          `${PROFILE.name} — Computer Science Student @ UET-VNU (GPA: ${PROFILE.education.gpa})`,
          'Focus: AI Engineering, Computer Vision (TensorFlow/ONNX), Full-Stack ML Deployment.',
        ]);
        return;
      }

      if (base === 'cat') {
        const match = PROJECTS.find((p) => p.key === arg || arg.includes(p.key));
        if (match) {
          navigate('projects');
          setHighlightedProject(match.key);
          setTimeout(() => setHighlightedProject(null), 2600);
          appendLog(cmd, [
            `${match.index}. ${match.title}`,
            `metrics: ${match.metrics.join(' · ')}`,
            `repo: ${match.github}`,
          ]);
        } else {
          appendLog(cmd, [
            `cat: ${arg || '(empty)'}: not found. Available: facial, viestyle, auction, vnu`,
          ]);
        }
        return;
      }

      if (base === 'open') {
        if (arg === 'github') {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          appendLog(cmd, [`opening ${PROFILE.github} ...`]);
          return;
        }
        if (arg === 'leetcode') {
          window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer');
          appendLog(cmd, [`opening ${PROFILE.leetcode} ...`]);
          return;
        }
        if (arg === 'email') {
          window.open(`mailto:${PROFILE.email}`, '_blank', 'noopener,noreferrer');
          appendLog(cmd, [`opening mail client for ${PROFILE.email} ...`]);
          return;
        }
        appendLog(cmd, ['usage: open <github|leetcode|email>']);
        return;
      }

      if (lower === 'help') {
        appendLog(cmd, [
          'cd <~|./about|./projects|./contact>  — navigate routes',
          'ls                                   — list items in current route',
          'pwd                                  — print current route path',
          'whoami                               — brief profile summary',
          'cat <facial|viestyle|auction|vnu>    — inspect & jump to project',
          'open <github|leetcode|email>         — open external link',
          'clear                                — clear & close output drawer',
        ]);
        return;
      }

      appendLog(cmd, [`bash: ${base}: command not found. Type "help" for available commands.`]);
    },
    [appendLog, currentRouteObj.pwd, navigate, route]
  );

  const handleCliSubmit = (e) => {
    e.preventDefault();
    executeCommand(cliInput);
    setCliInput('');
    setSuggestionsDismissed(false);
  };

  const handleCliKeyDown = (e) => {
    if (e.key === 'Tab') {
      if (autocomplete.items.length > 0) {
        e.preventDefault();
        const chosen = autocomplete.items[suggestionIdx % autocomplete.items.length];
        setCliInput(chosen.full);
        if (autocomplete.items.length > 1) {
          setSuggestionIdx((prev) => (prev + 1) % autocomplete.items.length);
        }
      }
      return;
    }

    if (e.key === 'Escape') {
      if (autocomplete.items.length > 0 && !suggestionsDismissed) {
        setSuggestionsDismissed(true);
      } else if (drawerOpen) {
        setDrawerOpen(false);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      if (history.length === 0) return;
      e.preventDefault();
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setCliInput(history[nextIdx]);
      setSuggestionsDismissed(true);
      return;
    }

    if (e.key === 'ArrowDown') {
      if (history.length === 0 || historyIdx === -1) return;
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setCliInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setCliInput('');
      }
      setSuggestionsDismissed(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c0e] text-[#e6edf3] font-mono selection:bg-[#3fb950]/25 selection:text-[#e6edf3]">
      {/* Global Font & Minimal Keyframe Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        body {
          background-color: #0a0c0e;
          color: #e6edf3;
          font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          -webkit-font-smoothing: antialiased;
        }
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .cursor-blink {
          animation: blink 1.1s step-end infinite;
        }
        @keyframes routeFadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .route-enter {
          animation: routeFadeIn 0.2s ease-out both;
        }
        .cli-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .cli-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .cli-scroll::-webkit-scrollbar-thumb {
          background-color: #1f252b;
          border-radius: 3px;
        }
        @media print {
          body { background: #ffffff !important; color: #000000 !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* ====================================================================
          TOP NAVIGATION BAR (Strictly Dark Mode, No Theme Switcher, No Print)
          ==================================================================== */}
      <header className="sticky top-0 z-30 bg-[#0a0c0e]/95 backdrop-blur-sm border-b border-[#1f252b] no-print">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4 text-xs sm:text-[13px]">
          <button
            type="button"
            onClick={() => navigate('welcome')}
            className="font-semibold text-[#e6edf3] hover:text-[#4ade80] transition-colors cursor-pointer shrink-0"
          >
            hiep@uet:<span className="text-[#3fb950]">~</span>$
          </button>

          <nav aria-label="Primary routes" className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
            {ROUTES.map((r) => {
              const isActive = route === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => navigate(r.id)}
                  className={`px-2 py-1 rounded transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#4ade80] bg-[#3fb950]/10 border border-[#3fb950]/40 font-semibold'
                      : 'text-[#8b949e] hover:text-[#e6edf3] border border-transparent'
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ====================================================================
          ACTIVE ROUTE VIEWPORT
          ==================================================================== */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-32 no-print">
        {route === 'welcome' && (
          <WelcomeView onNavigate={navigate} onFocusCli={focusCli} />
        )}
        {route === 'about' && <AboutView />}
        {route === 'projects' && (
          <ProjectsView highlightedProject={highlightedProject} />
        )}
        {route === 'contact' && <ContactView />}
      </main>

      {/* Print-Only Monochrome Resume */}
      <PrintResumeView />

      {/* ====================================================================
          PERSISTENT BOTTOM CLI BAR + OUTPUT DRAWER + TAB AUTOCOMPLETE STRIP
          ==================================================================== */}
      <div className="fixed bottom-0 inset-x-0 z-40 no-print">
        <div className="max-w-4xl mx-auto px-3 sm:px-6">
          {/* Collapsible Command Output Drawer */}
          {drawerOpen && cliLogs.length > 0 && (
            <div className="mb-1.5 rounded-t-md border border-[#1f252b] bg-[#101317]/95 backdrop-blur-md shadow-2xl overflow-hidden">
              <div className="px-3 py-1.5 border-b border-[#1f252b] flex items-center justify-between text-[11px] text-[#8b949e]">
                <span>terminal output</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCliLogs([]);
                      setDrawerOpen(false);
                    }}
                    className="hover:text-[#e6edf3] transition-colors cursor-pointer"
                  >
                    [× clear]
                  </button>
                </div>
              </div>
              <div className="px-3 py-2 max-h-[200px] overflow-y-auto cli-scroll space-y-2 text-xs">
                {cliLogs.map((entry) => (
                  <div key={entry.id} className="space-y-0.5">
                    <div>
                      <span className="text-[#3fb950]">{entry.prompt}</span>{' '}
                      <span className="text-[#e6edf3]">{entry.cmd}</span>
                    </div>
                    <div className="pl-2.5 border-l border-[#1f252b] text-[#8b949e] space-y-0.5">
                      {entry.output.map((line, i) => (
                        <div key={i} className="whitespace-pre-wrap break-words">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div ref={drawerEndRef} />
              </div>
            </div>
          )}

          {/* Real-Time Tab Autocomplete Suggestions Strip */}
          {autocomplete.items.length > 0 && (
            <div className="mb-1.5 px-3 py-1.5 rounded-md border border-[#1f252b] bg-[#101317]/95 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-xs shadow-lg">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-[#8b949e] mr-1">suggestions:</span>
                {autocomplete.items.map((item, idx) => {
                  const isHighlighted = idx === suggestionIdx % autocomplete.items.length;
                  return (
                    <button
                      key={item.full}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setCliInput(item.full);
                        cliInputRef.current?.focus();
                      }}
                      className={`px-2 py-0.5 rounded border text-[11px] transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'border-[#3fb950] bg-[#3fb950]/15 text-[#4ade80]'
                          : 'border-[#1f252b] bg-[#0a0c0e] text-[#8b949e] hover:text-[#e6edf3]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[10.5px] text-[#8b949e] hidden sm:inline">
                <kbd className="px-1.5 py-0.5 rounded border border-[#1f252b] bg-[#0a0c0e] text-[#4ade80]">
                  Tab
                </kbd>{' '}
                to complete
              </span>
            </div>
          )}
        </div>

        {/* Fixed Bottom CLI Prompt Bar */}
        <div className="border-t border-[#1f252b] bg-[#0a0c0e]/95 backdrop-blur-md">
          <form
            onSubmit={handleCliSubmit}
            className="max-w-4xl mx-auto px-4 sm:px-6 h-11 flex items-center gap-2 text-xs sm:text-[13px]"
          >
            <label htmlFor="bottom-cli-input" className="shrink-0 select-none">
              <span className="text-[#3fb950]">{PROFILE.handle}</span>
              <span className="text-[#8b949e]">:</span>
              <span className="text-[#e6edf3]">{currentRouteObj.path}</span>
              <span className="text-[#3fb950]">$</span>
            </label>

            {/* Input with Inline Ghost Autocomplete */}
            <div className="relative flex-1 flex items-center overflow-hidden">
              <input
                ref={cliInputRef}
                id="bottom-cli-input"
                type="text"
                value={cliInput}
                onChange={(e) => {
                  setCliInput(e.target.value);
                  setSuggestionsDismissed(false);
                }}
                onKeyDown={handleCliKeyDown}
                autoComplete="off"
                spellCheck="false"
                placeholder='type "help" or "cd ./projects" (Tab to complete)...'
                className="w-full bg-transparent outline-none text-[#e6edf3] placeholder:text-[#8b949e]/50 relative z-10"
              />
              {ghostText && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center pointer-events-none whitespace-pre overflow-hidden"
                >
                  <span className="invisible">{cliInput}</span>
                  <span className="text-[#8b949e]/45">{ghostText}</span>
                </div>
              )}
            </div>

            {cliLogs.length > 0 && (
              <button
                type="button"
                onClick={() => setDrawerOpen((prev) => !prev)}
                className="text-[11px] text-[#8b949e] hover:text-[#4ade80] transition-colors shrink-0 cursor-pointer"
              >
                {drawerOpen ? '[hide]' : '[logs]'}
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}