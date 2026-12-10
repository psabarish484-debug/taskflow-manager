# TaskFlow — Full-Stack Task & Operations Workspace

[![Live Deployment](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://taskflow-manager-sabby4.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6.19-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/Neon-PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)

**TaskFlow** is a full-stack task and operations management workspace built for daily execution, deadline tracking, and multi-user workflows. Each user receives an isolated, authenticated workspace with real-time completion analytics, instant List and Kanban Board switching, and persistent cloud PostgreSQL storage.

**Live Production URL:** [https://taskflow-manager-sabby4.vercel.app](https://taskflow-manager-sabby4.vercel.app)

---

## Core Features & Use Cases

- **Private Multi-User Workspaces:** Secure account registration and sign-in with user-scoped database isolation so each team member manages only their own tasks.
- **Dual Workflow Views:** Switch seamlessly between a structured **List View** and an interactive **Kanban Board** (`To Do`, `In Progress`, `Completed`).
- **Operational Categorization & Priority:** Organize deliverables across `General`, `Work`, `Personal`, and `Operations` categories with `Low`, `Medium`, and `High` priority badges.
- **Persistent Deadline Tracking:** Tasks remain stored permanently in Neon PostgreSQL across sessions, tracking due dates and completion metrics until manually deleted.
- **Full CRUD Task Lifecycle:** Create, inspect, edit, update status, delete individual tasks, or bulk-clear completed items.

---

## Tech Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js 16 (App Router, Turbopack), React, TypeScript | Responsive client/server UI, List & Kanban views, and live metrics |
| **Styling** | Tailwind CSS | Clean, light-mode executive workspace interface |
| **Backend API** | Next.js Route Handlers (`src/app/api/*`) | RESTful endpoints for authentication and user-scoped task CRUD |
| **Authentication** | `jose` (JWT) + `bcryptjs` + HTTP-Only Cookies | Password hashing and stateless encrypted session tokens |
| **ORM & Database** | Prisma ORM (`v6.19`) + Neon Serverless PostgreSQL | Type-safe schema modeling and cloud persistence |
| **Deployment & Hosting** | Vercel + GitHub CI/CD | Automatic production builds on push to `main` (`rhel-openssl-3.0.x` runtime) |

### Project Structure

```text
taskflow-manager/
├── prisma/
│   └── schema.prisma              # User & Task relational models (PostgreSQL)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/              # register, login, logout, and session check (/me)
│   │   │   └── tasks/             # GET/POST /api/tasks & PATCH/DELETE /api/tasks/[id]
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AuthScreen.tsx         # Sign In & Create Account interface
│   │   ├── TaskDashboard.tsx      # Analytics cards, filters, List & Kanban board
│   │   └── WorkspaceShell.tsx     # Authenticated navigation & session shell
│   └── lib/
│       ├── auth.ts                # JWT creation, verification, and cookie helpers
│       └── prisma.ts              # Singleton Prisma client instance
├── package.json
└── tsconfig.json