import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  PencilLine,
  Plus,
  Trash2,
} from 'lucide-react';
import { PortfolioProfile, PortfolioProject } from '../types';

interface Task01PortfolioProps {
  mode: 'portfolio' | 'edit';
  profile: PortfolioProfile;
  onUpdateProfile: (next: PortfolioProfile) => void;
  onSwitchToPortfolio: () => void;
  onSwitchToConnect: () => void;
}

export default function Task01Portfolio({
  mode,
  profile,
  onUpdateProfile,
  onSwitchToPortfolio,
  onSwitchToConnect,
}: Task01PortfolioProps) {
  const [skillsDraft, setSkillsDraft] = useState(profile.skills.join(', '));

  // Contact form validation state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const dynamicGreeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning — welcome to my portfolio.';
    if (hour < 18) return 'Good afternoon — welcome to my portfolio.';
    return 'Good evening — welcome to my portfolio.';
  }, []);

  const cleanGithubHandle =
    profile.githubUsername.trim().replace(/^@/, '') || 'yourusername';
  const githubUrl = `https://github.com/${cleanGithubHandle}`;

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter at least 2 characters for your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmittedName(name.trim());
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  const handleSkillsBlur = () => {
    const parsed = skillsDraft
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onUpdateProfile({ ...profile, skills: parsed });
  };

  const handleProjectChange = (
    idx: number,
    field: keyof PortfolioProject,
    value: string
  ) => {
    const nextProjects = profile.projects.map((p, i) =>
      i === idx ? { ...p, [field]: value } : p
    );
    onUpdateProfile({ ...profile, projects: nextProjects });
  };

  const handleAddProject = () => {
    onUpdateProfile({
      ...profile,
      projects: [
        ...profile.projects,
        {
          title: 'New Web Project',
          description: 'Describe what you built and the problem it solves.',
          stack: 'HTML5 · CSS3 · JavaScript',
        },
      ],
    });
  };

  const handleRemoveProject = (idx: number) => {
    onUpdateProfile({
      ...profile,
      projects: profile.projects.filter((_, i) => i !== idx),
    });
  };

  if (mode === 'edit') {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p className="text-xs font-medium text-blue-600">
                Personalize Task 01 · Syncs automatically with your exported code
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
                Edit Your Portfolio Details
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onSwitchToPortfolio}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Preview Portfolio
              </button>
              <button
                type="button"
                onClick={onSwitchToConnect}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Next: Connect GitHub
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Your Full Name
              </label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, fullName: e.target.value })
                }
                placeholder="e.g., Bhumika Balaganur"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Role / Headline
              </label>
              <input
                type="text"
                value={profile.headline}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, headline: e.target.value })
                }
                placeholder="e.g., Web Development Intern"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                City / Location
              </label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, location: e.target.value })
                }
                placeholder="e.g., Bengaluru, India"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, email: e.target.value })
                }
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                GitHub Username (used for repo links)
              </label>
              <input
                type="text"
                value={profile.githubUsername}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, githubUsername: e.target.value })
                }
                placeholder="e.g., bhumika-dev"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                value={profile.linkedinUrl}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, linkedinUrl: e.target.value })
                }
                placeholder="https://linkedin.com/in/your-profile"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700">
                About Me Bio
              </label>
              <textarea
                rows={3}
                value={profile.about}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, about: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700">
                Skills (comma-separated)
              </label>
              <input
                type="text"
                value={skillsDraft}
                onChange={(e) => setSkillsDraft(e.target.value)}
                onBlur={handleSkillsBlur}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Projects Editor */}
          <div className="mt-8 border-t border-slate-200 pt-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Projects Grid ({profile.projects.length})
              </h2>
              <button
                type="button"
                onClick={handleAddProject}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Project
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {profile.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      Project 0{idx + 1}
                    </span>
                    {profile.projects.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveProject(idx)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) =>
                        handleProjectChange(idx, 'title', e.target.value)
                      }
                      placeholder="Project Title"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={proj.stack}
                      onChange={(e) =>
                        handleProjectChange(idx, 'stack', e.target.value)
                      }
                      placeholder="Tech Stack"
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) =>
                        handleProjectChange(idx, 'description', e.target.value)
                      }
                      placeholder="Short project description"
                      className="sm:col-span-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Action Banner below Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
        <div>
          <p className="text-xs font-medium text-blue-600">
            Week 01 · Task 01 · Repository: TXON_01
          </p>
          <p className="text-sm font-semibold text-slate-900">
            Live Responsive Personal Portfolio & Landing Page
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onSwitchToConnect}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            How to Connect GitHub & LinkedIn
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Portfolio Site Frame */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {/* Semantic Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 sm:px-10">
          <span className="font-display text-base font-bold text-slate-900 whitespace-nowrap shrink-0">
            {profile.fullName || 'Your Name'}
          </span>
          <nav
            aria-label="Portfolio section navigation"
            className="flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => scrollToSection('portfolio-about')}
              className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('portfolio-skills')}
              className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Skills
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('portfolio-projects')}
              className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('portfolio-contact')}
              className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="px-6 py-14 sm:px-10 lg:py-16">
          <p className="text-sm font-semibold text-blue-600">{dynamicGreeting}</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl [text-wrap:balance]">
            {profile.fullName || 'Your Name'}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-slate-600">
            <span>{profile.headline || 'Frontend Web Developer'}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 text-slate-400" />
              {profile.location || 'India'}
            </span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('portfolio-projects')}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Projects
            </button>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
            </a>
          </div>
        </section>

        {/* About Me */}
        <section
          id="portfolio-about"
          className="border-t border-slate-200 px-6 py-12 sm:px-10"
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-xl font-bold text-slate-900">About Me</h2>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                {profile.about}
              </p>
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section
          id="portfolio-skills"
          className="border-t border-slate-200 px-6 py-12 sm:px-10"
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Technical Skills
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Core frontend technologies and layout fundamentals.
              </p>
            </div>
            <div className="md:col-span-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {profile.skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section
          id="portfolio-projects"
          className="border-t border-slate-200 px-6 py-12 sm:px-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Projects Grid
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Selected projects showcasing HTML5, CSS3, and JavaScript work.
              </p>
            </div>
            <button
              type="button"
              onClick={onSwitchToConnect}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <PencilLine className="h-3.5 w-3.5" />
              Ready to upload to TXON_01
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {profile.projects.map((proj, index) => (
              <article
                key={`${proj.title}-${index}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-slate-500">
                    Project 0{index + 1}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {proj.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500">
                  {proj.stack}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Contact Form Validation */}
        <section
          id="portfolio-contact"
          className="border-t border-slate-200 px-6 py-12 sm:px-10"
        >
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-display text-xl font-bold text-slate-900">Contact Me</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Includes interactive JavaScript validation for name, email format, and
                minimum message length.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-700">
                <Mail className="h-4 w-4 text-slate-400" />
                <a href={`mailto:${profile.email}`} className="hover:text-blue-600">
                  {profile.email}
                </a>
              </p>
            </div>

            <div className="md:col-span-7">
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write at least 10 characters..."
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Send Message
                  </button>

                  {submittedName && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      Message validated and received from {submittedName}.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
