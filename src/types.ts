export type ActiveTab = 'portfolio' | 'edit' | 'connect';

export interface PortfolioProject {
  title: string;
  description: string;
  stack: string;
}

export interface PortfolioProfile {
  fullName: string;
  headline: string;
  location: string;
  about: string;
  email: string;
  githubUsername: string;
  linkedinUrl: string;
  skills: string[];
  projects: PortfolioProject[];
}

export interface Week1Checklist {
  editedProfile: boolean;
  downloadedFiles: boolean;
  createdGithubRepo: boolean;
  enabledPages: boolean;
  postedLinkedin: boolean;
}
