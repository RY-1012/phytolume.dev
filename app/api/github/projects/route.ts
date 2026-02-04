import { Octokit } from '@octokit/rest';
import { NextResponse } from 'next/server';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const USERNAME = 'RY-1012';

export async function GET() {
  try {
    const { data: repos } = await octokit.repos.listForUser({
      username: USERNAME,
      per_page: 100,
    });

    // Featured projects matching the portfolio
    const featuredProjects = [
      'yolov4-food-detection',
      'ml-business-dashboard',
      'django-lms',
      'acm-github-practice',
    ];

    const projectsData = repos
      .filter(repo => 
        featuredProjects.some(project => 
          repo.name.toLowerCase().includes(project.toLowerCase())
        )
      )
      .map(async (repo) => {
        // Get commit activity
        const { data: commits } = await octokit.repos.listCommits({
          owner: USERNAME,
          repo: repo.name,
          per_page: 100,
        }).catch(() => ({ data: [] }));

        // Get languages
        const { data: languages } = await octokit.repos.listLanguages({
          owner: USERNAME,
          repo: repo.name,
        }).catch(() => ({ data: {} }));

        return {
          name: repo.name,
          description: repo.description,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          watchers: repo.watchers_count,
          language: repo.language,
          languages: languages,
          topics: repo.topics,
          url: repo.html_url,
          homepage: repo.homepage,
          createdAt: repo.created_at,
          updatedAt: repo.updated_at,
          pushedAt: repo.pushed_at,
          commitCount: commits.length,
          recentCommits: commits.slice(0, 10).map(c => ({
            sha: c.sha,
            message: c.commit.message,
            date: c.commit.author?.date,
          })),
        };
      });

    const resolvedProjects = await Promise.all(projectsData);

    return NextResponse.json({
      projects: resolvedProjects,
      totalProjects: repos.length,
    });
  } catch (error: any) {
    console.error('GitHub Projects API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch projects data',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
