import React, { memo, useState } from 'react';
import styles from '../styles/SearchBar.module.css';

interface SearchBarProps {
    searchTerm: string;
    filterBookmarked: boolean;
    onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    searchHistory: string[];
    onSearchSubmit: (searchTerm: string) => void; // New prop for submitting search
}

export const SearchBar = memo(({
    searchTerm,
    filterBookmarked,
    onSearchChange,
    onFilterChange,
    searchHistory,
    onSearchSubmit
}: SearchBarProps) => {
    const [suggestions, setSuggestions] = useState<string[]>([]);

    const handleFocus = () => {
        setSuggestions(searchHistory);
    };

    const handleBlur = () => {
        // Hide suggestions after a short delay to allow click events to register
        setTimeout(() => setSuggestions([]), 100);
    };

    const handleSuggestionClick = (suggestion: string) => {
        onSearchSubmit(suggestion); // Use the new prop to submit the search
        setSuggestions([]);
    };

    return (
        <div className={styles.searchBarContainer}>
            <div className={styles.searchInputWrapper}>
                <input
                    type="text"
                    placeholder="Search for repositories..."
                    value={searchTerm}
                    onChange={onSearchChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={styles.searchInput}
                />
                {/* Search Icon */}
                <svg className={styles.searchIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>

                {suggestions.length > 0 && (
                    <ul className={styles.suggestionsList}>
                        {suggestions.map((suggestion, index) => (
                            <li key={index} onMouseDown={() => handleSuggestionClick(suggestion)}>
                                {suggestion}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            
            <label className={styles.filterLabel}>
                <input
                    type="checkbox"
                    checked={filterBookmarked}
                    onChange={onFilterChange}
                    className={styles.filterCheckbox}
                />
                <span className={styles.filterText}>
                    Bookmarked only
                </span>
            </label>
        </div>
    );
});
