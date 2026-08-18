# Quiz Builder

A full-stack quiz creation platform built with **NestJS**, **TypeScript**, **PostgreSQL + Sequelize**, **Next.js**, and **Tailwind CSS**.

## Features

- Create quizzes with any number of questions.
- Three question types: true/false, short text, and multiple choice with several correct answers.
- Form validation on both frontend and backend.
- Browse quizzes with question counts.
- View each quiz and its answer structure in read-only mode.
- Delete quizzes directly from the dashboard.
- PostgreSQL migrations, a sample seed, responsive UI, ESLint, Prettier, and backend unit tests.

## Project structure

```text
quiz-builder/
├── backend/
│   └── src/
│       ├── common/
│       ├── config/
│       ├── database/
│       │   ├── migrations/
│       │   ├── models/
│       │   └── seeders/
│       └── quizzes/
│           └── dto/
├── frontend/
│   ├── pages/
│   │   └── quizzes/
│   ├── components/
│   ├── services/
│   └── styles/
├── docker-compose.yml
└── package.json
```

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer
- Docker Desktop (recommended) or a local PostgreSQL 14+ installation

## Quick start

1. Install all backend and frontend dependencies from the repository root:

   ```bash
   npm install
   ```

2. Create local environment files:

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env.local
   ```

3. Start PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

4. Create the schema and sample quiz:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. Start both applications:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000/quizzes](http://localhost:3000/quizzes). The API runs at [http://localhost:4000](http://localhost:4000).

## Environment variables

Backend variables are documented in `backend/.env.example`:

Real `.env` files are ignored by Git.

## API

| Method   | Path           | Description                          |
| -------- | -------------- | ------------------------------------ |
| `POST`   | `/quizzes`     | Create a quiz                        |
| `GET`    | `/quizzes`     | List quiz titles and question counts |
| `GET`    | `/quizzes/:id` | Get a quiz with all questions        |
| `DELETE` | `/quizzes/:id` | Delete a quiz and its questions      |

### Create a sample quiz through the API

```bash
curl -X POST http://localhost:4000/quizzes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Web fundamentals",
    "questions": [
      {
        "text": "HTML is a programming language.",
        "type": "boolean",
        "booleanAnswer": false
      },
      {
        "text": "Which CSS property changes text color?",
        "type": "input",
        "inputAnswer": "color"
      },
      {
        "text": "Select semantic HTML elements.",
        "type": "checkbox",
        "options": ["article", "section", "div", "nav"],
        "checkboxAnswers": ["article", "section", "nav"]
      }
    ]
  }'
```

## Database commands

```bash
npm run db:migrate       # apply pending migrations
npm run db:seed          # insert the sample quiz
npm run db:reset         # roll back, migrate, and seed again
```

Sequelize does not use automatic schema synchronization. Database changes are explicit and reviewable in `backend/src/database/migrations`.

## Quality checks

Run these commands from the repository root:

```bash
npm run lint
npm run format:check
npm run test
npm run build
```

For production, configure the same environment variables, run migrations, build both workspaces with `npm run build`, then start the API with `npm run start:prod -w backend` and the frontend with `npm run start -w frontend`.
