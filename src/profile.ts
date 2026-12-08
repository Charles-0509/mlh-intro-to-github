export interface HackerProfile {
  name: string;
  github: string;
  event: string;
  skills: string[];
}

export function formatProfileCard(profile: HackerProfile): string {
  const lines = [
    `# ${profile.name} (@${profile.github})`,
    `Event : ${profile.event}`,
    `Stack : ${profile.skills.join(", ")}`,
  ];
  return lines.join("\n");
}

export const defaultProfile: HackerProfile = {
  name: "Charles Smith",
  github: "Charles-0509",
  event: "MLH Global Hack Week: Open Source Week (Dec 2026)",
  skills: ["TypeScript", "JavaScript", "Node.js", "Git & GitHub"],
};

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(formatProfileCard(defaultProfile));
}
