# Frontend Developer Portfolio – Backend

Hey there! 👋 This is the Strapi 5 backend that powers my personal frontend developer portfolio. It stores the projects, blog posts, and media that the public site consumes, and it keeps everything tidy in one place so I can focus on building new work instead of maintaining a custom CMS.

## Tech Stack

- **Strapi 5** with the TypeScript-ready project structure.
- **PostgreSQL** (Neon-hosted in production, SQLite fallback for local experimentation).
- **Cloudinary** for asset storage via the official Strapi upload provider.
- **Node 18+ / npm** with the default Strapi tooling and scripts.

## Content Architecture

| Collection | What it stores | Highlights |
| --- | --- | --- |
| `Project` | Featured & past work for the portfolio | title, description, image, live URL, repo URL, date, category enum (FEM, CS50W, Freelance, Personal), featured flag, repeatable `Tech` component |
| `Post` | Blog posts and long-form notes | title, slug, excerpt, Rich Text body, image, publish date with draft/publish workflow |
| `Tech` component | Individual technologies used in a project | simple `name` field, plugged into the `Project` repeatable zone |

Because everything lives in Strapi collections, the frontend can fetch exactly what it needs through REST or GraphQL without additional glue code.


✨
