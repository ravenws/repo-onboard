# repo-onboard

> Point it at a GitHub repository and get a short guide to start contributing: how to run it, where to start reading, and which issues fit a newcomer.

**Status:** 🚧 Early development. Nothing to install yet. Follow the [roadmap](#roadmap) below.

## The problem

Opening an unfamiliar repository is slow. Before writing a single line, you have to figure out:

- What stack does it use, and how do I run it locally?
- Which environment variables do I need?
- Which files matter, and where should I start reading?

The answers are usually scattered across `package.json`, `Dockerfile`, `.env.example`, config files and an outdated README.

## The idea

`repo-onboard` reads those files and puts the answers in one place.

```bash
# planned usage (v0.1)
npx repo-onboard https://github.com/owner/repo
```

Planned output:

- Detected stack (language, framework, package manager)
- Available scripts (`dev`, `build`, `test`, ...) and what they do
- Required environment variables
- Suggested files to read first

## Roadmap

- [ ] **v0.1:** CLI that detects the stack from `package.json` and lists scripts
- [ ] **v0.2:** Detect env vars (`.env.example`) and Docker setup; unit tests and CI
- [ ] **v0.5:** Web app: paste a repo URL, get a shareable guide
- [ ] **v1.0:** AI-written guide where every file it cites is checked to really exist
- [ ] **v1.2:** MCP server so coding agents can ask for onboarding context

## Tech stack (planned)

TypeScript · Node.js · Vitest · GitHub Actions, later Next.js and PostgreSQL

## License

[MIT](LICENSE)
