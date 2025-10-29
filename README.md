# GitHub Repository Finder

This is a simple React application that allows you to search for repositories on GitHub. You can also bookmark your favorite repositories.

## Features

*   Search for repositories on GitHub.
*   View a list of search results.
*   Bookmark your favorite repositories.
*   Filter to view only bookmarked repositories.
*   Search history suggestions.
*   Debounced API calls to prevent rate-limiting.
*   State persisted in `localStorage` and `sessionStorage`.

## Project Structure

The project is a standard Vite + React + TypeScript application. The main files and directories are organized as follows:

```
/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and other assets
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── styles/          # CSS modules for components
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── ...              # Other configuration files
├── package.json         # Project dependencies and scripts
└── README.md            # This file
```

## Getting Started

### Prerequisites

*   Node.js (v18 or later)
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd github
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Application

To start the development server, run:

```bash
npm run dev
```

This will start the application in development mode. Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Building for Production

To build the application for production, run:

```bash
npm run build
```

This will create a `dist` directory with the production-ready files.

## Components

### `App.tsx`

The main application component. It manages the application's state, fetches data from the GitHub API, and passes data and event handlers to child components.

### `RepoCard.tsx`

Displays a single repository in a card format. It is memoized to prevent re-renders unless its props change.

### `RepoList.tsx`

Renders a list of `RepoCard` components. It is memoized to prevent re-renders if the list and handlers don't change.

### `SearchBar.tsx`

Provides the user interface for searching repositories. It is memoized to prevent re-renders if its props have not changed.

### `StatusDisplay.tsx`

Displays the current status of the application, such as loading indicators, error messages, or empty states. It is memoized to prevent re-renders if its props have not changed.

## Hooks

### `useDebounce.ts`

A custom hook to debounce a value. It is used to prevent API calls from being made on every keystroke.

### `useLocalStorage.ts`

A custom hook to sync state with the browser's `localStorage`. It is used to persist bookmarked repositories.

### `useSessionStorage.ts`

A custom hook to sync state with the browser's `sessionStorage`. It is used to persist search results and search history for the current session.

## Memoization Strategy

The application uses memoization to optimize performance by preventing unnecessary re-renders.

*   **`React.memo`**: All of the presentational components are wrapped in `React.memo`.
*   **`useMemo`**: Used in `App.tsx` to memoize the `filteredResults`.
*   **`useCallback`**: Used in `App.tsx` to memoize event handlers.