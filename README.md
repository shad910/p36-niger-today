# Niger Today

Niger Today is a full-stack web application organized as a monorepo. It contains the backend server and frontend application in a single Git repository.

## Project Structure

| Directory | Description |
|---|---|
| `backend/` | Server-side application, API endpoints, and backend logic. |
| `frontend/` | Vite-powered client-side application and user interface. |

## Getting Started

Clone the repository:

```bash
git clone <repository-url>
cd p36-niger-today
```

Install the backend dependencies:

```bash
cd backend
npm ci
```

Install the frontend dependencies:

```bash
cd ../frontend
npm ci
```

## Running the Applications

The backend and frontend run independently.

**Backend**

```bash
cd backend
npm run
```

Check the available scripts and run the appropriate development command.

**Frontend**

```bash
cd frontend
npm run dev
```

## Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)

## Repository Architecture

This repository uses a monorepo architecture. Both applications are maintained in one Git repository while retaining their own dependencies, configurations, and application code.

## License

See the repository for license information.