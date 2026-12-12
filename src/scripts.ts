// Format npm scripts as a two-column table, for example:
//
//   Script  Command
//   ------  ---------------
//   dev     tsx src/index.ts
//   build   tsc
export function formatScriptsTable(scripts: Record<string, string> = {}): string {
  const rows = Object.entries(scripts);
  if (rows.length === 0) {
    return "No npm scripts found.";
  }

  const header: [string, string] = ["Script", "Command"];
  const nameWidth = Math.max(header[0].length, ...rows.map(([name]) => name.length));
  const commandWidth = Math.max(header[1].length, ...rows.map(([, command]) => command.length));

  const line = (name: string, command: string) => `${name.padEnd(nameWidth)}  ${command}`;

  return [
    line(header[0], header[1]),
    line("-".repeat(nameWidth), "-".repeat(commandWidth)),
    ...rows.map(([name, command]) => line(name, command)),
  ].join("\n");
}
