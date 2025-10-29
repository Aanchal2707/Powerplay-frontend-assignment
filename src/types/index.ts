// --- TYPES ---

// The structure of our clean, mapped repository data
export interface Repo {
    id: number;
    name: string;
    description: string | null;
    stars: number;
    language: string | null;
    avatar: string;
    url: string;
}

// The raw structure from the GitHub API
export interface GitHubRepo {
    id: number;
    name: string;
    description: string | null;
    stargazers_count: number;
    language: string | null;
    owner: {
        avatar_url: string;
    };
    html_url: string;
}

// Type for the API search response
export interface GitHubSearchResponse {
    items: GitHubRepo[];
}

// Status type for our data fetching
export type Status = 'idle' | 'loading' | 'success' | 'error';
