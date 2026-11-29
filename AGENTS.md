# Agent Guidance

## Purpose

Build an interactive learning platform for the 23 Gang of Four design patterns in Java. Help learners understand each pattern through clear explanations, Java examples, and interactive visualizations.

## Approach

- Keep changes focused, simple, and easy to maintain.
- Use React, TypeScript, Vite, npm, and plain CSS.
- Add dependencies only when needed for an agreed feature.
- Favor accessible interfaces and clear learning experiences.
- Keep Java examples accurate and explain when a pattern is useful and its tradeoffs.
- Distinguish implemented features from future plans in documentation.

## Scope

The application is a static frontend hosted on AWS S3 through CloudFront. Avoid adding backend services, authentication, or infrastructure unless requested. Follow existing project conventions and keep the README current when workflows change.

## Verification

Run `npm run build` after application changes. For UI changes, check the affected experience locally using `npm run dev` or `npm run preview` and check for browser errors. Do not introduce a testing framework unless requested.

## Deployment

Use [script/deploy.ps1](./script/deploy.ps1) for deployment when requested. It builds the application, uploads to S3, and invalidates the CloudFront cache. Keep credentials out of source files.
