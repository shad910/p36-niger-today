# Niger Today — Frontend

The frontend is the client-side application of Niger Today. It provides the user interface and communicates with the backend server through API requests.

This application uses **Vite** for development and production builds.

## Table of Contents

- [Technology](#technology)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Installation](#installation)
- [Development](#development)
- [Production Build](#production-build)
- [Linting](#linting)
- [Environment Variables](#environment-variables)
- [Backend Integration](#backend-integration)

## Technology

The frontend uses the following tools:

- **Vite** — Development server and build tool.
- **JavaScript** — Application programming language.
- **ESLint** — Code quality and linting.

Add your actual UI framework and other dependencies here after checking `package.json`.

## Project Structure

```text
frontend/
│
├── public/              # Static assets
├── src/                 # Application source code
│
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
├── eslint.config.js     # ESLint configuration
│
├── package.json         # Dependencies and scripts
├── package-lock.json    # Dependency lockfile
└── README.md            # Frontend documentation
```

### Directory Overview

| File or Directory  | Purpose                                   |
| ------------------ | ----------------------------------------- |
| `public/`          | Static assets served directly by Vite.    |
| `src/`             | Main frontend application source code.    |
| `index.html`       | Main HTML entry point.                    |
| `vite.config.js`   | Vite development and build configuration. |
| `eslint.config.js` | JavaScript linting configuration.         |
| `package.json`     | Dependencies and available npm scripts.   |

## Requirements

Before starting, ensure you have installed:

- Node.js (an LTS version compatible with the project).
- npm.
- Git.

Check your installed versions:

```bash
node --version
npm --version
```

## Installation

Navigate to the frontend directory:

```bash
cd frontend
```

Install the project dependencies:

```bash
npm ci
```

`npm ci` installs dependencies using the committed `package-lock.json`.

## Development

Start the development server:

```bash
npm run dev
```

Vite will display the local development URL in your terminal.

Open that URL in your browser to access the frontend application.

## Production Build

Generate the production build:

```bash
npm run build
```

The generated production files are placed in:

```text
frontend/dist/
```

Preview the production build locally:

```bash
npm run preview
```

## Linting

Run ESLint using the project's configured script:

```bash
npm run lint
```

Check `package.json` to confirm that the `lint` script is available.

## Environment Variables

For frontend environment variables, Vite exposes variables prefixed with `VITE_` to client-side application code.

Example `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:<BACKEND_PORT>
```

Replace the example URL with the actual backend API address and port.

Create a local environment file when required:

```bash
cp .env.example .env.local
```

**Security:** Never put passwords, private API keys, database credentials, or other server-side secrets in `VITE_` variables. These values can be exposed in the browser.

## Backend Integration

The frontend communicates with the Niger Today backend through its API.

The API base URL should be configured through the appropriate frontend environment variable rather than hardcoded throughout the application.

Ensure that the backend server is running before testing features that require API communication.

## Development Notes

- Keep frontend dependencies inside the `frontend/` directory.
- Keep application source code inside `src/`.
- Do not commit `node_modules/`, build output, or local environment files.
- Use the root `.gitignore` for repository-wide ignore rules.
- Keep frontend-specific documentation in this directory.

## Related Documentation

- [Main Project Documentation](../README.md)
- [Backend Documentation](../backend/README.md)
