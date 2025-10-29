import { memo } from 'react';
import type { Status } from '../types';
import styles from '../styles/StatusDisplay.module.css';

interface StatusDisplayProps {
     status: Status;
     error: string | null;
     hasResults: boolean;
     isFiltered: boolean;
     searchTerm: string;
}

/**
 * A component to display status messages (loading, error, empty).
 */
export const StatusDisplay = memo(({ status, error, hasResults, isFiltered, searchTerm }: StatusDisplayProps) => {
    if (status === 'loading') {
        return (
            <div className={styles.loadingContainer}>
                <div className="spinner"></div> {/* Uses global.css spinner class */}
                <p className={styles.loadingText}>Loading results...</p>
            </div>
        );
    }

    if (status === 'error') {
        return (
            <div className={styles.errorContainer}>
                <span className={styles.emoji}>😢</span>
                <p className={styles.errorTitle}>An error occurred</p>
                <p className={styles.errorMessage}>{error || "Something went wrong."}</p>
            </div>
        );
    }
    
    if (status === 'success' && !hasResults) {
         if (isFiltered) {
            return (
                <div className={styles.statusContainer}>
                    <span className={styles.emoji}>🧐</span>
                    <p className={styles.emptyTitle}>No bookmarked repositories found.</p>
                    <p className={styles.emptySubtitle}>Try unchecking "Bookmarked only" or bookmarking some results.</p>
                </div>
            );
         }
         if (searchTerm) {
            return (
                <div className={styles.statusContainer}>
                    <span className={styles.emoji}>🤷</span>
                    <p className={styles.emptyTitle}>No results found for "{searchTerm}"</p>
                    <p className={styles.emptySubtitle}>Try a different search term.</p>
                </div>
            );
         }
    }
    
    if (status === 'idle' && !searchTerm) {
        return (
            <div className={styles.statusContainer}>
                <span className={styles.emoji}>👋</span>
                <p className={styles.emptyTitle}>Welcome to the GitHub Repo Finder!</p>
                <p className={styles.emptySubtitle}>Type in the search bar above to find repositories.</p>
            </div>
        );
    }
    
    return null; // No status to display
});
