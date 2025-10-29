import { memo, useCallback } from 'react';
import type { Repo } from '../types';
import styles from '../styles/RepoCard.module.css';

interface RepoCardProps {
    repo: Repo;
    isBookmarked: boolean;
    onToggleBookmark: (repo: Repo) => void;
}

/**
 * A single repository card.
 * Memoized to prevent re-renders unless its props change.
 */
export const RepoCard = memo(({ repo, isBookmarked, onToggleBookmark }: RepoCardProps) => {
    // Use useCallback to memoize the click handler for this specific repo
    const handleToggle = useCallback(() => {
        onToggleBookmark(repo);
    }, [onToggleBookmark, repo]);
    
    const bookmarkText = isBookmarked ? "Bookmarked" : "Bookmark";
    const bookmarkButtonClasses = `${styles.bookmarkButton} ${isBookmarked ? styles.bookmarked : ''}`;

    return (
        <li className={styles.card}>
            <div className={styles.cardBody}>
                <div className={styles.cardHeader}>
                    <img 
                        src={repo.avatar} 
                        alt={`${repo.name} owner avatar`}
                        className={styles.avatar}
                        onError={(e) => (e.currentTarget.src = 'https://placehold.co/48x48/606060/FFFFFF?text=??')}
                    />
                    <a 
                        href={repo.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={styles.repoName}
                    >
                        {repo.name}
                    </a>
                </div>
                <p className={styles.description}>
                    {repo.description || <span className={styles.descriptionItalic}>No description provided.</span>}
                </p>
                <div className={styles.stats}>
                    <span className={styles.statItem}>
                        {/* Star Icon */}
                        <svg className={`${styles.statIcon} ${styles.starIcon}`} fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 7.09l6.572-.955L10 0l2.939 6.135 6.572.955-4.756 4.455 1.123 6.545z"></path></svg>
                        {(repo.stars ?? 0).toLocaleString()}
                    </span>
                    {repo.language && (
                        <span className={styles.statItem}>
                            {/* Code Icon */}
                            <svg className={styles.statIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                            {repo.language}
                        </span>
                    )}
                </div>
            </div>
            <div className={styles.cardFooter}>
                <button
                    onClick={handleToggle}
                    className={bookmarkButtonClasses}
                >
                    ★ {bookmarkText}
                </button>
            </div>
        </li>
    );
});
