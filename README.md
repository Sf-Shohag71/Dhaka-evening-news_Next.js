# Dhaka Evening News

A modern, responsive digital news portal built with **Next.js**, **React**, **Tailwind CSS**, **DaisyUI**, **Framer Motion**, and **Better Auth** (backed by **MongoDB**). Created by **Shakh Farid** as an original newsroom web application featuring category-based news feeds, social and email authentication, a creator/about profile, and an interactive career portal.

- **Live Demo:** [https://dhaka-evening-news-next-js.vercel.app/category/0](https://dhaka-evening-news-next-js.vercel.app/category/0)
- **GitHub Repository:** [https://github.com/Sf-Shohag71/Dhaka-evening-news_Next.js.git](https://github.com/Sf-Shohag71/Dhaka-evening-news_Next.js.git)
- **Reference Task & Resource Repository:** [https://github.com/ProgrammingHero1/dragon-news-resources](https://github.com/ProgrammingHero1/dragon-news-resources)
- **Creator Portfolio:** [https://shakhfarid.com/](https://shakhfarid.com/)

---

## Table of Contents

- [Overview & Uniqueness](#overview--uniqueness)
- [Key Features](#key-features)
- [Tools, Libraries & Technologies Used](#tools-libraries--technologies-used)
- [Project Structure](#project-structure)
- [Design Improvements Over Base Concept](#design-improvements-over-base-concept)
- [Authentication & Configuration Notes](#authentication--configuration-notes)
- [Environment Variables](#environment-variables)
- [Getting Started Locally](#getting-started-locally)
- [Deployment on Vercel](#deployment-on-vercel)
- [Future Scope](#future-scope)
- [Author](#author)

---

## Overview & Uniqueness

**Dhaka Evening News** reimagines a classic evening news portal into a responsive, fast-loading web application. While inspired by news portal task specifications and starter resources, the project introduces a distinct brand identity (**Dhaka Evening News**), a custom logo (`@/assets/logo.png`) and tagline (_"Journalism Without Fear or Favour"_), refined responsive layouts, sticky desktop sidebars with custom scrollbars, authentication flows powered by Better Auth, an animated About/Developer page, and an interactive Career page.

> **Portfolio Note:** Add your Figma design link and task checklist directly below or in a dedicated **Design & Tasks** table so reviewers inspecting your portfolio can easily cross-reference your UI design and feature milestones.

---

## Key Features

- **Category News Feed (`/category/[id]`):** Browse stories by category with an active category highlight on desktop, empty-state handling when no articles exist, and a responsive 12-column grid layout.
- **Sticky Desktop Sidebars:**
  - **Left Sidebar (`Leftsidebar.jsx`):** Displays desktop category navigation and a curated **Sports** spotlight section with formatted dates (`date-fns`) and hover transitions.
  - **Right Sidebar (`RightSidebar.jsx`):** Provides social sign-in actions (Google & GitHub) with per-provider loading states, error feedback, and a **Q-Zone** visual showcase (`Swimming`, `Class`, `Play Ground`, and background artwork).
- **Multi-Method Authentication (Better Auth):** Supports Email & Password (`emailAndPassword.enabled = true`) alongside **Google** and **GitHub** OAuth providers persisted in MongoDB via `@better-auth/mongo-adapter`.
- **Responsive Header & Navigation (`Header.jsx`, `Navbar.jsx`):** Displays the portal branding and current formatted date cleanly across desktop (`lg:block`) while keeping mobile/tablet viewports focused on the reading feed.
- **Animated About / Creator Page (`/about`):** Showcases the developer behind the portal (**Shakh Farid**), experience, education, certifications, and animated skill bars using `framer-motion`.
- **Interactive Career Page (`/career`):** Features demo open roles across Engineering, Editorial, Design, and Growth, department/job-type filtering, keyword search, and an interactive application modal.

---

## Tools, Libraries & Technologies Used

| Category              | Tools / Libraries / Technologies                                                   | Role in the Project                                                                                              |
| :-------------------- | :--------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| **Core Framework**    | **Next.js** (App Router), **React**                                                | Server & client rendering, dynamic routes (`/category/[id]`, `/about`, `/career`), and `next/image` optimization |
| **Styling & UI**      | **Tailwind CSS**, **DaisyUI**, **React Hook-form**                                 | Responsive grid layout, utility classes, button/form/badge components, and custom `.slim-scrollbar` utilities    |
| **Icons**             | **React Icons** (`react-icons/fa`, `react-icons/fc`)                               | Calendar icons, brand icons (Google, GitHub), navigation/action icons                                            |
| **Animations**        | **Framer Motion** (`framer-motion`)                                                | Scroll-triggered section reveals, animated skill progress bars, card hover states, and modal transitions         |
| **Authentication**    | **Better Auth** (`better-auth`, `better-auth/react`, `@better-auth/mongo-adapter`) | Email/password sign-in, Google & GitHub social OAuth, React auth hooks/client, and MongoDB adapter               |
| **Database**          | **MongoDB** (`mongodb` / MongoDB Atlas)                                            | Persisting authentication records and fetching category/news data                                                |
| **Date & Time**       | **date-fns**                                                                       | Formatting published dates and displaying the current date in the header/sidebars                                |
| **Design & Workflow** | **Figma**, **Git & GitHub**, **Vercel**                                            | UI/UX design reference, version control, and production hosting/deployments                                      |

---

## Project Structure

A representative layout of the application's core files:

```text
├── src/
│   ├── app/
│   │   ├── (main)/
│   │   │   ├── about/
│   │   │   │   └── page.jsx          # Animated developer & portal About page
│   │   │   ├── career/
│   │   │   │   └── page.jsx          # Interactive Career page with filters & modal
│   │   │   └── category/
│   │   │       └── [id]/
│   │   │           └── page.jsx      # Category news feed & 3-column desktop grid
│   │   └── globals.css               # Tailwind CSS, DaisyUI & slim scrollbar utilities
│   ├── components/
│   │   └── home/
│   │       └── news/
│   │           ├── Header.jsx        # Desktop brand header & live formatted date
│   │           ├── Leftsidebar.jsx   # Categories + featured Sports news
│   │           ├── NewsFeedList.jsx  # Main category news list
│   │           └── RightSidebar.jsx  # Social login buttons + Q-Zone cards
│   └── lib/
│       ├── auth.js                   # Better Auth server configuration (MongoDB + OAuth)
│       ├── auth-client.js            # Better Auth React client configuration
│       └── data.js                   # Category and news data-fetching helpers
└── public/ / src/assets/             # Custom brand logo and Q-Zone / UI assets
```

---

## Design Improvements Over Base Concept

Compared to a standard starter news layout, several deliberate UI/UX and engineering refinements were implemented:

- Unique Brand Identity: Rebranded as Dhaka Evening News with a custom logo, editorial tagline, and tailored color accents instead of generic placeholder branding.

- True Sticky Sidebars Without Grid Overlap: Used lg:sticky lg:top-24 with items-start on the 12-column grid so Leftsidebar and RightSidebar stay anchored alongside scrolling articles on desktop without breaking grid flow or overlapping the center feed.

- Responsive Visibility Tuning: Hid the large Header banner on mobile and tablet (hidden lg:block) so mobile readers get immediate access to navigation and news cards, while keeping category navigation clean on smaller screens.

- Button-Level Loading & Error States: Added provider-specific loading spinners (loadingProvider) and inline error alerts in RightSidebar.jsx so users get immediate feedback during OAuth redirects and clear messages if sign-in fails.

- Motion & Micro-Interactions: Added scroll-triggered reveals, hover elevation, and animated skill progress bars on /about and /career using framer-motion.

---

## Authentication & Configuration Notes

- Single socialProviders Object: In src/lib/auth.js, define both google and github inside one socialProviders object (duplicate keys in a JavaScript object literal overwrite earlier provider entries).

- Client Base URL: In client components ("use client"), server-only variables like process.env.BETTER*AUTH_URL are not exposed unless prefixed with NEXT_PUBLIC*. Using window.location.origin in the browser (with NEXT_PUBLIC_BETTER_AUTH_URL / BETTER_AUTH_URL fallback) keeps client requests aligned with the active origin.

- Google OAuth Origins & Redirects: Ensure your Google Cloud OAuth 2.0 Client includes:

- Authorized JavaScript origins: https://dhaka-evening-news-next-js.vercel.app (and http://localhost:3000 for local dev)

- Authorized redirect URIs: https://dhaka-evening-news-next-js.vercel.app/api/auth/callback/google (and http://localhost:3000/api/auth/callback/google for local dev)

---

## Environment Variables

Create a .env.local file for local development and configure the matching variables in Vercel -> Project Settings -> Environment Variables:

- BETTER_AUTH_SECRET=your-strong-random-secret
- BETTER_AUTH_URL=http://localhost:3000
- NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

- MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/

- GOOGLE_CLIENT_ID=your-google-client-id
- GOOGLE_CLIENT_SECRET=your-google-client-secret

- GITHUB_CLIENT_ID=your-github-client-id
- GITHUB_CLIENT_SECRET=your-github-client-secret

---

## Getting Started Locally

- Clone the repository: git clone
  - [https://github.com/Sf-Shohag71/Dhaka-evening-news_Next.js.git](https://github.com/Sf-Shohag71/Dhaka-evening-news_Next.js.git)
    cd Dhaka-evening-news_Next.js
- Install dependencies:
  npm install
  npm install framer-motion

- Configure environment variables:
  npm install
  npm install framer-motion

- Configure environment variables:
  Add your .env.local file with MongoDB, Better Auth, Google, and GitHub credentials.

- Run the development server:
  npm run dev
  Open http://localhost:3000 in your browser.

---

## Future Scope

- Full Article Reader & Comments: Build out rich article detail pages (/news/[id]), breaking news tickers, bookmarking/saved stories for authenticated users, and moderated reader comments.

- Database-Backed Careers & Applications: Connect /career job postings and submitted applications to MongoDB and an admin/editor dashboard.

- Search, Pagination & Filtering: Add full-text news search, pagination or infinite scroll on category feeds, and reading-time / dark-theme polish.

- Editorial CMS & Analytics: Add role-based access control for journalists/editors to publish and manage stories directly from the portal.

---

## Author

Shakh Farid — Software Engineer, Nextjs, Reactjs & WordPress Developer

Portfolio: https://shakhfarid.com/

GitHub: https://github.com/Sf-Shohag71

Email: shakhfarid71@gmail.com

Location: Dhaka, Bangladesh
