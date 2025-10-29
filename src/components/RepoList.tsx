import { memo } from 'react';
import type { Repo } from '../types';
import { RepoCard } from './RepoCard';
import styles from '../styles/RepoList.module.css';

interface RepoListProps {
    repos: Repo[];
    bookmarkedRepos: Repo[];
    onToggleBookmark: (repo: Repo) => void;
}

/**
 * The list of repository cards.
 * Memoized to prevent re-renders if the list and handlers don't change.
 */
export const RepoList = memo(({ repos, bookmarkedRepos, onToggleBookmark }: RepoListProps) => {
    return (
        <ul className={styles.repoListGrid}>
            {repos.map(repo => (
                <RepoCard
                    key={repo.id}
                    repo={repo}
                    isBookmarked={bookmarkedRepos.some(bookmarkedRepo => bookmarkedRepo.id === repo.id)}
                    onToggleBookmark={onToggleBookmark}
                />
            ))}
        </ul>
    );
});
