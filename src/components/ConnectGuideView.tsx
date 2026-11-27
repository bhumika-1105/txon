import { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
} from 'lucide-react';
import { PortfolioProfile, Week1Checklist } from '../types';

interface ConnectGuideViewProps {
  profile: PortfolioProfile;
  checklist: Week1Checklist;
  onToggleStep: (step: keyof Week1Checklist) => void;
  onDownloadBundle: () => void;
  onOpenCodeModal: () => void;
}

export default function ConnectGuideView({
  profile,
  checklist,
  onToggleStep,
  onDownloadBundle,
  onOpenCodeModal,
}: ConnectGuideViewProps) {
  const [copiedType, setCopiedType] = useState<'commands' | 'linkedin' | null>(null);

  const githubUsername =
    profile.githubUsername.trim().replace(/^@/, '') || 'your-github-username';
  const repoUrl = `https://github.com/${githubUsername}/TXON_01`;
  const liveDemoUrl = `https://${githubUsername}.github.io/TXON_01/`;

  const gitCommands = `git init
git add index.html style.css script.js README.md
git commit -m "Complete TXON_01 Responsive Portfolio"
git branch -M main
git remote add origin https://github.com/${githubUsername}/TXON_01.git
git push -u origin main`;

  const linkedinPost = `Completed Week 01 (Task 01) of my Web Development Internship with @TXON!

I built a Responsive Personal Portfolio & Landing Page (TXON_01) using HTML5, CSS3 (Grid & Flexbox), and JavaScript:
- Semantic sections: Navigation Bar, About Me, Skills, Projects Grid, and Contact
- Smooth-scrolling links and social/GitHub profile integration
- Dynamic time-of-day greeting and interactive contact form validation

GitHub Repository: ${repoUrl}
Live Preview: ${liveDemoUrl}

#TXON #WebDevelopment #HTML5 #CSS3 #JavaScript #Portfolio`;

  const copyText = async (type: 'commands' | 'linkedin', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-medium text-blue-600">
              Week 01 Submission Guide · Repository Name: TXON_01
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              How to Connect GitHub, Live Link & LinkedIn
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Follow these four steps in order to finish and submit Task 01.
            </p>
          </div>
          <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
            {completedCount} / 5 done
          </span>
        </div>

        {/* Step 1: Download Files */}
        <div className="mt-6 space-y-6">
          <section className="rounded-xl border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Step 1. Download your personalized Task 01 files
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Your name, skills, links, and projects are baked directly into these 4 files:{' '}
                  <span className="font-mono text-xs text-slate-800">
                    index.html, style.css, script.js, README.md
                  </span>
                  .
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onDownloadBundle}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download All Files
                </button>
                <button
                  type="button"
                  onClick={onOpenCodeModal}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Inspect Code
                </button>
              </div>
            </div>
            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={checklist.downloadedFiles}
                onChange={() => onToggleStep('downloadedFiles')}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span className={checklist.downloadedFiles ? 'line-through text-slate-400' : ''}>
                I downloaded the 4 files into a folder on my computer
              </span>
            </label>
          </section>

          {/* Step 2: Create GitHub Repository TXON_01 */}
          <section className="rounded-xl border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                Step 2. Create GitHub repository named TXON_01 & upload files
              </h2>
              <a
                href="https://github.com/new"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
              >
                Open GitHub New Repo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-3 grid gap-4 md:grid-cols-2 text-sm text-slate-600">
              <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
                <p className="font-semibold text-slate-900">Easiest method (No Git commands)</p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed">
                  <li>
                    Go to GitHub and create a <strong>Public</strong> repository named exactly{' '}
                    <span className="font-mono font-semibold text-slate-900">TXON_01</span>.
                  </li>
                  <li>
                    Click <strong>uploading an existing file</strong> on the empty repository page.
                  </li>
                  <li>
                    Drag and drop <span className="font-mono">index.html</span>,{' '}
                    <span className="font-mono">style.css</span>,{' '}
                    <span className="font-mono">script.js</span>, and{' '}
                    <span className="font-mono">README.md</span>.
                  </li>
                  <li>
                    Click <strong>Commit changes</strong> at the bottom.
                  </li>
                </ol>
              </div>

              <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900">Or push using Git terminal</p>
                  <button
                    type="button"
                    onClick={() => copyText('commands', gitCommands)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    {copiedType === 'commands' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-2 overflow-x-auto rounded-md bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                  <code>{gitCommands}</code>
                </pre>
              </div>
            </div>

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={checklist.createdGithubRepo}
                onChange={() => onToggleStep('createdGithubRepo')}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span className={checklist.createdGithubRepo ? 'line-through text-slate-400' : ''}>
                I created {repoUrl} and uploaded my files
              </span>
            </label>
          </section>

          {/* Step 3: Turn on GitHub Pages */}
          <section className="rounded-xl border border-slate-200 p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              Step 3. Get your live website link (GitHub Pages)
            </h2>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600">
              <li>
                Inside your <span className="font-mono text-slate-800">TXON_01</span> repository on
                GitHub, click <strong>Settings</strong> → <strong>Pages</strong> (left sidebar).
              </li>
              <li>
                Under <strong>Build and deployment → Branch</strong>, select{' '}
                <strong>main</strong> and folder <strong>/ (root)</strong>, then click{' '}
                <strong>Save</strong>.
              </li>
              <li>
                Wait ~1 minute and refresh. Your live portfolio URL will appear at{' '}
                <span className="font-mono text-slate-900">{liveDemoUrl}</span>.
              </li>
            </ol>
            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={checklist.enabledPages}
                onChange={() => onToggleStep('enabledPages')}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span className={checklist.enabledPages ? 'line-through text-slate-400' : ''}>
                My portfolio opens live on GitHub Pages
              </span>
            </label>
          </section>

          {/* Step 4: LinkedIn Video Showcase */}
          <section className="rounded-xl border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Step 4. Record a quick demo video & post on LinkedIn
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Record a 30–45 second screen video scrolling through your portfolio and testing the
                  contact form validation, then tag <strong>@TXON</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('linkedin', linkedinPost)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedType === 'linkedin' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied Post</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy LinkedIn Post</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-700">
              {linkedinPost}
            </pre>

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={checklist.postedLinkedin}
                onChange={() => onToggleStep('postedLinkedin')}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span className={checklist.postedLinkedin ? 'line-through text-slate-400' : ''}>
                I posted the demo video on LinkedIn and tagged TXON
              </span>
            </label>
          </section>
        </div>
      </div>
    </div>
  );
}
