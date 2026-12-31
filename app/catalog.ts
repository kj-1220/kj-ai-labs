type Project = { name: string; url?: string };
type Collection = {
  name: string;
  icon: string;
  projects: Project[];
  homeUrl?: string;
};

const tournament = {
  name: "KJ Tourney Lab",
  url: "https://kj-tourney-lab.vercel.app/",
};

export const collections: Collection[] = [
  {
    name: "NCAA Tournament",
    icon: "basketball",
    homeUrl: tournament.url,
    projects: [tournament],
  },
  {
    name: "Quant Lab",
    icon: "chart",
    projects: [
      { name: "AI World Trade Intelligence" },
      { name: "Apple Value Chain" },
      { name: "Global Oilseed Intelligence" },
      { name: "Hedge Fund Operations Simulator" },
      { name: "Options Intelligence" },
      { name: "Tesla and SpaceX Value Chains" },
    ],
  },
  {
    name: "Legal Lab",
    icon: "courthouse",
    projects: [
      { name: "Judge Intelligence" },
      { name: "Private Equity and M&A Contract Analyzer" },
    ],
  },
  {
    name: "Applied AI",
    icon: "network",
    projects: [
      { name: "Chief of Staff" },
      { name: "KitchenFlow" },
      { name: "Multi-Agent Data Science Team" },
      { name: "Second Brain" },
    ],
  },
];
