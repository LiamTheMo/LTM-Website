export interface ResumeEntry {
  title: string;
  place: string;
  dates: string;
  note?: string;
}

export const experience: ResumeEntry[] = [
  {
    title: "Game Developer",
    place: "AuStudio (Roblox), remote",
    dates: "Dec 2025 to now",
    note: "Gameplay, UI, animation and anti-cheat systems in Luau.",
  },
  {
    title: "Supervisor",
    place: "Hello Nori, Calgary",
    dates: "Apr 2026 to now",
    note: "Promoted from server within a month. Built the Excel systems for operations and performance tracking.",
  },
  {
    title: "Computer Tech",
    place: "Freelance, Calgary",
    dates: "2018 to now",
    note: "Custom builds, repairs and network troubleshooting for people and small businesses.",
  },
];

export const education: ResumeEntry[] = [
  {
    title: "BSc Computer Science (in progress)",
    place: "Mount Royal University, Calgary",
    dates: "2024 to 2028",
  },
];
