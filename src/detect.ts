import type { PackageJson } from "./package-json.js";

// Which npm package tells us which framework is used.
// Order matters: more specific frameworks come first
// (a Next.js app also depends on React).
const FRAMEWORKS: { name: string; packageName: string }[] = [
  { name: "Next.js", packageName: "next" },
  { name: "Nuxt", packageName: "nuxt" },
  { name: "SvelteKit", packageName: "@sveltejs/kit" },
  { name: "React", packageName: "react" },
  { name: "Vue", packageName: "vue" },
  { name: "Svelte", packageName: "svelte" },
  { name: "Angular", packageName: "@angular/core" },
  { name: "NestJS", packageName: "@nestjs/core" },
  { name: "Express", packageName: "express" },
  { name: "Fastify", packageName: "fastify" },
];

export function detectFrameworks(pkg: PackageJson): string[] {
  const allDependencies = {
    ...pkg.dependencies,
    ...pkg.devDependencies,
  };

  return FRAMEWORKS.filter((framework) => framework.packageName in allDependencies).map(
    (framework) => framework.name,
  );
}

export function usesTypeScript(pkg: PackageJson): boolean {
  return "typescript" in { ...pkg.dependencies, ...pkg.devDependencies };
}
