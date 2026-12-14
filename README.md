# HN Reader — a Hacker News client

A fast Hacker News reader built with React and Redux Toolkit: top, new, Ask HN and Show HN feeds, full-text search, infinite scroll, and story pages with nested comments.

**Live:** https://hn-reader-gino.netlify.app

## Why Hacker News (and not Reddit any more)

This app started as a Reddit client built on Reddit's public `.json` endpoints. In 2025 Reddit closed key-free access to its API: the browser now gets a CORS error and Reddit returns 403, even for a logged-in user, and new API keys are rarely approved for personal projects. I moved the app to the public [Algolia Hacker News API](https://hn.algolia.com/api), which is free, needs no key and allows browser calls, so the app shows real, live data again. The Redux structure and the components were kept and adapted.

## What it does

- **Feeds:** Top, New, Ask HN, Show HN, as tabs. The feed and the search live in the URL (`/?feed=ask`, `/?search=react`), so links can be shared and the back button works.
- **Search** across all Hacker News stories.
- **Infinite scroll** with `IntersectionObserver`, skipping stories already shown when pages shift.
- **Story page** (`/item/:id`) that loads its own data, so a shared link or a refresh works, with **nested comments** you can collapse.
- **Loading skeletons, error and empty states.**

## Security

Hacker News comments are HTML written by users. They are sanitized with **DOMPurify** (a short allow-list of tags, no scripts, no event handlers, no `javascript:` links) before React renders them, to block cross-site scripting (XSS). Unit tests check this.

## Stack

React 19, Redux Toolkit (async thunks), React Router 7, Axios, DOMPurify, CSS. Tests with Jest and React Testing Library. Hosted on Netlify.

## Run locally

```bash
npm install
npm start      # development server
npm test       # unit tests
```
