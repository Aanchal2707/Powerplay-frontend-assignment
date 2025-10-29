import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSessionStorage } from './hooks/useSessionStorage';
import type { Repo, GitHubSearchResponse, GitHubRepo, Status } from './types';
import { SearchBar } from './components/searchBar';
import { RepoList } from './components/RepoList';
import { StatusDisplay } from './components/StatusDisplay';
import styles from './App.module.css';

// --- CONSTANTS ---
const GITHUB_API_URL = 'https://api.github.com/search/repositories';
const DEBOUNCE_DELAY = 500; // As required (>= 300ms)

/**
 * The main application component.
 */
export function App() {
    // --- STATE ---
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [filterBookmarked, setFilterBookmarked] = useState<boolean>(false);
    const [bookmarkedRepos, setBookmarkedRepos] = useLocalStorage<Repo[]>('githubBookmarks', []);

    const [results, setResults] = useSessionStorage<Repo[]>('searchResults', []);
    const [searchHistory, setSearchHistory] = useSessionStorage<string[]>('searchHistory', []);
    const [status, setStatus] = useState<Status>('idle');
    const [error, setError] = useState<string | null>(null);
    
    // --- HOOKS ---
    const debouncedSearchTerm = useDebounce(searchTerm, DEBOUNCE_DELAY);

    // Effect for fetching data when debounced search term changes
    useEffect(() => {
        if (debouncedSearchTerm.trim() === "") {
            setResults([]);
            setStatus('idle');
            setError(null);
            return;
        }

        const fetchData = async () => {
            setStatus('loading');
            setError(null);
            
            try {
                const response = await fetch(`${GITHUB_API_URL}?q=${debouncedSearchTerm}&per_page=30`);
                
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
                }
                
                const data: GitHubSearchResponse = await response.json();
                
                // Map API data to our clean Repo type
                const mappedRepos: Repo[] = data.items.map((item: GitHubRepo) => ({
                    id: item.id,
                    name: item.name,
                    description: item.description,
                    stars: item.stargazers_count,
                    language: item.language,
                    avatar: item.owner.avatar_url,
                    url: item.html_url,
                }));
                
                setResults(mappedRepos);
                setStatus('success');

                // Add search term to history if not already present
                setSearchHistory(prevHistory => {
                    const trimmedTerm = debouncedSearchTerm.trim();
                    if (trimmedTerm && !prevHistory.includes(trimmedTerm)) {
                        return [trimmedTerm, ...prevHistory].slice(0, 10); // Keep only last 10 searches
                    }
                    return prevHistory;
                });
                
            } catch (e: any) {
                console.error("Fetch error:", e);
                setError(e.message);
                setStatus('error');
            }
        };

        fetchData();
    }, [debouncedSearchTerm, setResults, setSearchHistory]); // Only re-run when the debounced term changes

    // --- MEMOIZED VALUES ---

    // Memoize the filtered list of results
    const filteredResults = useMemo(() => {
        if (!filterBookmarked) {
            return results;
        }
        return bookmarkedRepos;
    }, [results, filterBookmarked, bookmarkedRepos]);

    // --- EVENT HANDLERS ---

    // Memoize event handlers to pass to child components
    const handleToggleBookmark = useCallback((repo: Repo) => {
        setBookmarkedRepos(prevRepos => {
            const isBookmarked = prevRepos.some(bookmarkedRepo => bookmarkedRepo.id === repo.id);
            if (isBookmarked) {
                return prevRepos.filter(bookmarkedRepo => bookmarkedRepo.id !== repo.id);
            } else {
                return [...prevRepos, repo];
            }
        });
    }, [setBookmarkedRepos]); // Dependency is stable

    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    }, []); // No dependencies

    const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setFilterBookmarked(e.target.checked);
    }, []); // No dependencies

    const handleSearchSubmit = useCallback((submittedSearchTerm: string) => {
        setSearchTerm(submittedSearchTerm);
    }, []);

    // --- RENDER ---
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>
                    GitHub Repository Finder
                </h1>
                
                <SearchBar
                    searchTerm={searchTerm}
                    filterBookmarked={filterBookmarked}
                    searchHistory={searchHistory}
                    onSearchChange={handleSearchChange}
                    onFilterChange={handleFilterChange}
                    onSearchSubmit={handleSearchSubmit}
                />
            </header>
            
            <main>
                <StatusDisplay
                    status={status}
                    error={error}
                    hasResults={filteredResults.length > 0}
                    isFiltered={filterBookmarked}
                    searchTerm={debouncedSearchTerm}
                />
                
                {filteredResults.length > 0 && (
                    <RepoList
                        repos={filteredResults}
                        bookmarkedRepos={bookmarkedRepos}
                        onToggleBookmark={handleToggleBookmark}
                    />
                )}
            </main>
        </div>
    );
}

