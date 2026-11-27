import { useEffect, useState } from 'react';
import CodeExportModal from './components/CodeExportModal';
import ConnectGuideView from './components/ConnectGuideView';
import Task01Portfolio from './components/Task01Portfolio';
import { generateTask01Bundle } from './data/taskCodeGenerators';
import { ActiveTab, PortfolioProfile, Week1Checklist } from './types';

const PROFILE_STORAGE_KEY = 'txon_01_portfolio_profile_v2';
const CHECKLIST_STORAGE_KEY = 'txon_01_checklist_v2';

const DEFAULT_PROFILE: PortfolioProfile = {
  fullName: 'Bhumika Balaganur',
  headline: 'Web Development Intern & Frontend Builder',
  location: 'India',
  about:
    'Aspiring web developer focused on crafting clean, accessible, and responsive web interfaces using semantic HTML5, modern CSS Grid and Flexbox layouts, and interactive JavaScript.',
  email: 'bhumikachetanbalaganur@gmail.com',
  githubUsername: 'bhumika-1105',
  linkedinUrl: 'https://linkedin.com/in/yourusername',
  skills: [
    'HTML5 Semantics',
    'CSS3 Grid & Flexbox',
    'Responsive Design',
    'JavaScript (ES6+)',
    'Form Validation',
    'Git & GitHub Pages',
  ],
  projects: [
    {
      title: 'Personal Portfolio Landing Page',
      description:
        'Multi-section responsive portfolio with smooth scrolling, dynamic time-of-day greeting, and interactive contact form validation.',
      stack: 'HTML5 · CSS3 · JavaScript',
    },
    {
      title: 'Student Course Landing UI',
      description:
        'Clean two-column responsive landing layout designed using CSS Flexbox and Grid breakpoints for mobile and desktop screens.',
      stack: 'HTML5 · CSS3 Grid · Flexbox',
    },
  ],
};

const DEFAULT_CHECKLIST: Week1Checklist = {
  editedProfile: false,
  downloadedFiles: false,
  createdGithubRepo: false,
  enabledPages: false,
  postedLinkedin: false,
};

const NAV_TABS: { id: ActiveTab; label: string }[] = [
  { id: 'portfolio', label: 'Live Portfolio' },
  { id: 'edit', label: 'Edit My Info' },
  { id: 'connect', label: 'How to Connect' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('portfolio');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const [profile, setProfile] = useState<PortfolioProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioProfile;
        if (!parsed.githubUsername || parsed.githubUsername === 'yourusername') {
          return { ...parsed, githubUsername: 'bhumika-1105' };
        }
        return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROFILE;
  });

  const [checklist, setChecklist] = useState<Week1Checklist>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Week1Checklist;
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CHECKLIST;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist));
    } catch {
      // Ignore storage errors
    }
  }, [checklist]);

  const handleToggleChecklistStep = (step: keyof Week1Checklist) => {
    setChecklist((prev) => ({
      ...prev,
      [step]: !prev[step],
    }));
  };

  const handleDownloadAllBundle = () => {
    const bundle = generateTask01Bundle(profile);
    bundle.files.forEach((file, idx) => {
      setTimeout(() => {
        const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      }, idx * 140);
    });
    setChecklist((prev) => ({ ...prev, downloadedFiles: true }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('portfolio')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            TXON_01 Studio
          </button>

          {/* Zone 2: Single-line navigation tabs */}
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-6 overflow-x-auto text-sm font-medium"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 py-5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-600 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get TXON_01 Files
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {(activeTab === 'portfolio' || activeTab === 'edit') && (
          <Task01Portfolio
            mode={activeTab}
            profile={profile}
            onUpdateProfile={(next) => {
              setProfile(next);
              setChecklist((prev) => ({ ...prev, editedProfile: true }));
            }}
            onSwitchToPortfolio={() => setActiveTab('portfolio')}
            onSwitchToConnect={() => setActiveTab('connect')}
          />
        )}

        {activeTab === 'connect' && (
          <ConnectGuideView
            profile={profile}
            checklist={checklist}
            onToggleStep={handleToggleChecklistStep}
            onDownloadBundle={handleDownloadAllBundle}
            onOpenCodeModal={() => setExportModalOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>TXON Web Development · Week 01 (Task 01)</span>
          <span>Responsive Personal Portfolio & Landing Page</span>
        </div>
      </footer>

      <CodeExportModal
        isOpen={exportModalOpen}
        profile={profile}
        onClose={() => setExportModalOpen(false)}
        onDownloaded={() =>
          setChecklist((prev) => ({ ...prev, downloadedFiles: true }))
        }
      />
    </div>
  );
}
