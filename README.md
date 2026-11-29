# Java Design Patterns

An interactive learning platform for exploring the 23 Gang of Four (GoF) design patterns in Java. The goal is to help developers understand the problems each pattern solves, how its parts work together, and when to apply it.

## Project scope

The platform will cover the three GoF pattern categories:

- **Creational:** how objects are created.
- **Structural:** how classes and objects are composed.
- **Behavioral:** how objects communicate and share responsibilities.

Planned learning experiences include Java code examples, explanations of practical use cases and tradeoffs, and interactive visualizations that let learners explore a pattern's behavior step by step.

The shared website template is implemented with responsive navigation for all 23 patterns, collapsible categories, pattern filtering, and light/dark themes. Singleton, Decorator, and Builder are the available lessons; all other pattern entries are inactive. The Singleton lesson is a shared-configuration lab: services request one AppConfig, a region change is visible on that same instance, and the equivalent Java can be an eager field, a lazy holder, or an enum. The Decorator lesson includes a coffee composition lab, dynamic wrapper diagram, generated Java, forward/backward execution steps, explanatory content, and Java I/O examples. The Builder lesson is a computer-configuration lab: choose CPU, RAM, storage, and an optional GPU; fluent Java updates live; build() always produces a Computer with defaults for unset required parts. Published lessons use the same page structure: playground, concept, and Java implementation. Practice includes scenario questions for each published pattern. Simulations run deterministically in TypeScript; Java is displayed as an equivalent implementation, not executed. Comparison labs, bookmarks, persistent learning progress, the secondary stream pipeline, and the other pattern simulations remain future work.

## Run locally

Requires Node.js 22.12+ (22.x) or 24+, and npm.

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal (normally http://localhost:5173).

To build and preview the production version:

```sh
npm run build
npm run preview
```

## Verify the simulation

Run `node --experimental-strip-types script/check-simulation.ts` to check wrapper order, totals, delegation and returns, duplicate ingredients, removal, and reset without a testing framework.

## Deploy to AWS

Requires PowerShell, AWS CLI v2, and configured AWS credentials with permission to upload to the existing S3 bucket and create CloudFront invalidations. Run `npm ci` first if dependencies are not installed.

```powershell
./script/deploy.ps1
```

The [deployment script](./script/deploy.ps1) builds the application, uploads the static output to the `java-design-pattern` S3 bucket, and requests cache invalidation for CloudFront distribution `E4KYZGJAXY20`. Cache invalidation completes asynchronously. AWS infrastructure must already exist.

