# repo-onboard

> Point it at a GitHub repository and get a short guide to start contributing: how to run it, where to start reading, and which issues fit a newcomer.

**Status:** 🚧 Early development. The first version works locally; it is not published to npm yet. See the [roadmap](#roadmap) below.

## The problem

Opening an unfamiliar repository is slow. Before writing a single line, you have to figure out:

- What stack does it use, and how do I run it locally?
- Which environment variables do I need?
- Which files matter, and where should I start reading?

The answers are usually scattered across `package.json`, `Dockerfile`, `.env.example`, config files and an outdated README.

## The idea

`repo-onboard` reads those files and puts the answers in one place.

```text
$ npm run dev -- https://github.com/shadcn-ui/taxonomy

Project: taxonomy
Version: 0.2.0
Stack:   Next.js, React (TypeScript)

Script       Command
-----------  ------------------------------------------
dev          concurrently "contentlayer dev" "next dev"
build        contentlayer build && next build
...
```

What it shows today:

- Project name, version and description
- Detected framework (Next.js, React, Vue, Svelte, Angular, Express, NestJS, ...) and language
- Available npm scripts and the command each one runs

Planned: required environment variables, Docker setup, and suggested files to read first.

## Try it

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/ravenws/repo-onboard.git
cd repo-onboard
npm install

npm run dev                                          # this project
npm run dev -- ../some-local-project                 # any local folder
npm run dev -- https://github.com/expressjs/express  # any public GitHub repo
npm test                                             # run the unit tests
```

## Roadmap

- [x] **v0.1:** CLI that detects the stack from `package.json` and lists scripts, for local folders and GitHub links
- [ ] **v0.2:** Detect env vars (`.env.example`) and Docker setup; unit tests and CI
- [ ] **v0.5:** Web app: paste a repo URL, get a shareable guide
- [ ] **v1.0:** AI-written guide where every file it cites is checked to really exist
- [ ] **v1.2:** MCP server so coding agents can ask for onboarding context

## Tech stack (planned)

TypeScript · Node.js · Vitest. Planned: GitHub Actions, Next.js and PostgreSQL.

## License

[MIT](LICENSE)
