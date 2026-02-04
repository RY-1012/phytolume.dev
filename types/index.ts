export interface GitHubActivity {
  username: string;
  name: string;
  bio: string;
  avatar: string;
  publicRepos: number;
  followers: number;
  following: number;
  annualCommits: number;
  recentRepos: Repository[];
  lastActivity: string | null;
}

export interface Repository {
  name: string;
  description: string;
  stars: number;
  language: string;
  url: string;
  updatedAt: string;
}

export interface ProjectData {
  name: string;
  description: string;
  stars: number;
  forks: number;
  watchers: number;
  language: string;
  languages: Record<string, number>;
  topics: string[];
  url: string;
  homepage: string | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  commitCount: number;
  recentCommits: Commit[];
}

export interface Commit {
  sha: string;
  message: string;
  date: string;
}

export interface VisitorInteraction {
  sessionId: string;
  type: 'view' | 'hover' | 'click' | 'navigate';
  metadata?: Record<string, any>;
  timestamp: string;
}

export interface AnalyticsData {
  totalVisits: number;
  uniqueSessions: number;
  interactionsByType: Record<string, number>;
  recentVisits: VisitorInteraction[];
}
