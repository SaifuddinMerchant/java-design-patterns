# Software Engineering Learning

A minimal React and TypeScript application built with Vite and plain CSS. The landing page displays **Hello World**.

## Prerequisites

- Node.js 22.12+ (22.x) or Node.js 24+; Node.js 24 LTS is recommended.
- npm (included with Node.js).

## Install

```sh
npm ci
```

The committed package-lock.json provides reproducible dependency installation.

## Local development

```sh
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Changes in src update automatically. Press Ctrl+C to stop the server.

## Production build

```sh
npm run build
```

This checks TypeScript and generates static HTML, JavaScript, and CSS in dist/. The output is suitable for AWS S3 static website hosting; no backend or Node.js runtime is required to serve it. Upload the contents of dist/ with index.html as the index document when configuring hosting separately. Infrastructure and deployment are outside this project’s scope.

## Preview the production build

After building:

```sh
npm run preview
```

Open the printed URL (normally http://localhost:4173). Press Ctrl+C to stop. Preview is intended for local verification.

## Project layout

- src/App.tsx: landing page component.
- src/main.tsx: React entry point.
- src/index.css: plain CSS styles.
- index.html: HTML entry point.
- vite.config.ts: Vite configuration.

Dependencies are limited to React, React DOM, TypeScript, Vite, the React Vite plugin, and the required type definitions. No testing framework or additional application libraries are included.
