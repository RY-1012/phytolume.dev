import { Octokit } from '@octokit/rest';
import { NextResponse } from 'next/server';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const USERNAME = 'RY-1012';

export async function GET() {
  try {
    // Fetch user data
    const { data: user } = await octokit.users.getByUsername({
      username: USERNAME,
    });

    // Fetch contribution activity
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const { data: events } = await octokit.activity.listPublicEventsForUser({
      username: USERNAME,
      per_page: 100,
    });

    // Count commits from events
    const commitEvents = events.filter(event => 
      event.type === 'PushEvent' && 
      event.created_at &&
      new Date(event.created_at) > oneYearAgo
    );

    const commitCount = commitEvents.reduce((total, event: any) => {
      return total + (event.payload?.commits?.length || 0);
    }, 0);

    // Fetch repositories
    const { data: repos } = await octokit.repos.listForUser({
      username: USERNAME,
      sort: 'updated',
      per_page: 10,
    });

    const activityData = {
      username: user.login,
      name: user.name,
      bio: user.bio,
      avatar: user.avatar_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      annualCommits: commitCount,
      recentRepos: repos.map(repo => ({
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        language: repo.language,
        url: repo.html_url,
        updatedAt: repo.updated_at,
      })),
      lastActivity: events[0]?.created_at || null,
    };

    return NextResponse.json(activityData);
  } catch (error: any) {
    console.error('GitHub API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch GitHub data',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
