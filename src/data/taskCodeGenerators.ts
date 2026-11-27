import { PortfolioProfile } from '../types';

export interface GeneratedFile {
  name: 'index.html' | 'style.css' | 'script.js' | 'README.md';
  language: string;
  content: string;
}

export interface GeneratedTask01Bundle {
  repoName: 'TXON_01';
  files: GeneratedFile[];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function generateTask01Bundle(profile: PortfolioProfile): GeneratedTask01Bundle {
  const safeName = escapeHtml(profile.fullName || 'Your Name');
  const safeHeadline = escapeHtml(profile.headline || 'Frontend Web Developer');
  const safeLocation = escapeHtml(profile.location || 'India');
  const safeAbout = escapeHtml(
    profile.about ||
      'I build clean, accessible, and responsive web interfaces using semantic HTML5, modern CSS Grid/Flexbox, and JavaScript.'
  );
  const safeEmail = escapeHtml(profile.email || 'hello@example.com');
  const cleanHandle = (profile.githubUsername || 'yourusername').trim().replace(/^@/, '');
  const safeGithub = escapeHtml(`https://github.com/${cleanHandle}`);
  const safeLinkedin = escapeHtml(
    profile.linkedinUrl || 'https://linkedin.com/in/yourusername'
  );

  const skillsHtml = profile.skills
    .filter((s) => s.trim().length > 0)
    .map((s) => `          <li>${escapeHtml(s.trim())}</li>`)
    .join('\n');

  const projectsHtml = profile.projects
    .map(
      (proj) => `        <article class="project-card">
          <h3>${escapeHtml(proj.title)}</h3>
          <p>${escapeHtml(proj.description)}</p>
          <span class="meta">${escapeHtml(proj.stack)}</span>
        </article>`
    )
    .join('\n');

  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeName} | Portfolio</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-row">
      <a href="#top" class="brand">${safeName}</a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero container">
      <p id="greeting" class="greeting">Hello, welcome to my portfolio.</p>
      <h1>${safeName}</h1>
      <p class="subtitle">${safeHeadline} · ${safeLocation}</p>
      <div class="hero-actions">
        <a href="#projects" class="btn btn-primary">View Projects</a>
        <a href="${safeGithub}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub Profile</a>
        <a href="${safeLinkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">LinkedIn</a>
      </div>
    </section>

    <section id="about" class="section container">
      <h2>About Me</h2>
      <p class="prose">${safeAbout}</p>
    </section>

    <section id="skills" class="section container">
      <h2>Technical Skills</h2>
      <ul class="skills-grid">
${skillsHtml}
      </ul>
    </section>

    <section id="projects" class="section container">
      <h2>Completed Projects</h2>
      <div class="projects-grid">
${projectsHtml}
      </div>
    </section>

    <section id="contact" class="section container">
      <h2>Contact Me</h2>
      <form id="contactForm" class="contact-form" novalidate>
        <div class="field">
          <label for="name">Full Name</label>
          <input type="text" id="name" name="name" placeholder="Enter your name" required />
          <small class="error" id="nameError"></small>
        </div>
        <div class="field">
          <label for="email">Email Address</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />
          <small class="error" id="emailError"></small>
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="4" placeholder="How can we collaborate?" required></textarea>
          <small class="error" id="messageError"></small>
        </div>
        <button type="submit" class="btn btn-primary">Send Message</button>
        <p id="formStatus" class="form-status" role="status" aria-live="polite"></p>
      </form>
      <p class="direct-email">Direct email: <a href="mailto:${safeEmail}">${safeEmail}</a></p>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p>&copy; <span id="year"></span> ${safeName}. Built for TXON Web Development Task 01.</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

  const styleCss = `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #0f172a;
  background-color: #f8fafc;
}

.container {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.site-header {
  position: sticky;
  top: 0;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #e2e8f0;
  z-index: 20;
}

.nav-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  height: 64px;
}

.brand {
  font-weight: 700;
  font-size: 1.05rem;
  color: #0f172a;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  text-decoration: none;
  color: #475569;
  font-weight: 500;
  font-size: 0.95rem;
}

.nav-links a:hover {
  color: #2563eb;
}

.hero {
  padding: 5rem 1.25rem 4rem;
}

.greeting {
  color: #2563eb;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.hero h1 {
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  line-height: 1.1;
  margin-bottom: 0.75rem;
}

.subtitle {
  color: #475569;
  font-size: 1.125rem;
  margin-bottom: 1.75rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  display: inline-block;
  padding: 0.7rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
}

.btn-primary {
  background: #2563eb;
  color: #ffffff;
}

.btn-primary:hover {
  background: #1d4ed8;
}

.btn-secondary {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
}

.btn-secondary:hover {
  border-color: #94a3b8;
}

.section {
  padding: 3.5rem 1.25rem;
  border-top: 1px solid #e2e8f0;
}

.section h2 {
  font-size: 1.6rem;
  margin-bottom: 1.25rem;
}

.prose {
  max-width: 65ch;
  line-height: 1.7;
  color: #334155;
}

.skills-grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.85rem;
}

.skills-grid li {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 0.9rem 1rem;
  border-radius: 8px;
  font-weight: 500;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.project-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.project-card h3 {
  font-size: 1.05rem;
}

.project-card p {
  color: #475569;
  line-height: 1.55;
  font-size: 0.94rem;
}

.meta {
  margin-top: auto;
  font-size: 0.82rem;
  color: #64748b;
}

.contact-form {
  max-width: 520px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-weight: 600;
  font-size: 0.9rem;
}

.field input,
.field textarea {
  padding: 0.7rem 0.85rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font: inherit;
  background: #ffffff;
}

.field input:focus,
.field textarea:focus {
  outline: 2px solid #2563eb;
  outline-offset: 1px;
}

.error {
  color: #dc2626;
  font-size: 0.82rem;
  min-height: 1em;
}

.form-status {
  font-size: 0.92rem;
  font-weight: 500;
  color: #16a34a;
}

.direct-email {
  margin-top: 1.25rem;
  color: #475569;
  font-size: 0.95rem;
}

.site-footer {
  border-top: 1px solid #e2e8f0;
  padding: 2rem 0;
  color: #64748b;
  font-size: 0.9rem;
}

@media (max-width: 640px) {
  .nav-links {
    gap: 0.9rem;
    font-size: 0.85rem;
  }
}`;

  const scriptJs = `const greetingEl = document.getElementById('greeting');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (greetingEl) {
  const hour = new Date().getHours();
  if (hour < 12) {
    greetingEl.textContent = 'Good morning — welcome to my portfolio.';
  } else if (hour < 18) {
    greetingEl.textContent = 'Good afternoon — welcome to my portfolio.';
  } else {
    greetingEl.textContent = 'Good evening — welcome to my portfolio.';
  }
}

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;

  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formStatus.textContent = '';

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (name.length < 2) {
    nameError.textContent = 'Please enter at least 2 characters for your name.';
    isValid = false;
  }

  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailPattern.test(email)) {
    emailError.textContent = 'Please enter a valid email address.';
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = 'Please write a message of at least 10 characters.';
    isValid = false;
  }

  if (isValid) {
    formStatus.textContent = \`Thanks, \${name}! Your message passed validation and is ready to send.\`;
    contactForm.reset();
  }
});`;

  const readmeMd = `# TXON_01 — Responsive Personal Portfolio & Landing Page

Built for **Week 01 (Task 01)** of the TXON Web Development Internship.

## Features Implemented
- Semantic HTML5 sections: Navigation Bar, Hero, About Me, Skills, Projects Grid, and Contact
- Responsive CSS Grid and Flexbox layout for desktop and mobile screens
- Smooth-scrolling section navigation links and GitHub/LinkedIn profile links
- Dynamic time-of-day greeting and interactive JavaScript contact form validation

## Live Link
Deploy easily on GitHub Pages via **Settings -> Pages -> main / (root)**.`;

  return {
    repoName: 'TXON_01',
    files: [
      { name: 'index.html', language: 'html', content: indexHtml },
      { name: 'style.css', language: 'css', content: styleCss },
      { name: 'script.js', language: 'javascript', content: scriptJs },
      { name: 'README.md', language: 'markdown', content: readmeMd },
    ],
  };
}
