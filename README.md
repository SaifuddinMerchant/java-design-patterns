# Java Design Patterns

An interactive learning platform for the 23 Gang of Four design patterns in Java. Learners explore what each pattern solves, how its parts work together, and when to apply it—through explanations, Java examples, and interactive visualizations.

Creational, structural, and behavioral patterns are organized in a shared site shell with filtering and light/dark themes. Available lessons today are Singleton, Factory Method (logistics transport lab), Builder, Decorator, Adapter (travel power plug lab), Bridge (remote/device lab), Flyweight (forest grid lab), Iterator (playlist lab), Mediator (ATC tower lab), Strategy (payment methods lab), State (coin-slot vending lab), Command (drawing editor lab), and Memento (text editor snapshots); the rest appear in the catalog as upcoming. Published lessons share the same structure (playground, concept, Java implementation) plus scenario practice. Simulations run in TypeScript; Java is shown as the equivalent implementation.

## Run locally

Requires Node.js 22.12+ (22.x) or 24+, and npm.

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal (normally http://localhost:5173).

```sh
npm run build
npm run preview
```

## Verify the simulation

```sh
node --experimental-strip-types script/check-simulation.ts
```

## Deploy to AWS

Requires PowerShell, AWS CLI v2, and configured AWS credentials.

```powershell
./script/deploy.ps1
```

Builds the app, uploads to S3, and invalidates the CloudFront cache. Infrastructure must already exist.
