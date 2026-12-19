#!/usr/bin/env node
// Renders a contributions card (stats + last-12-months heatmap) as an SVG.
// Usage: GH_TOKEN=... node scripts/contrib-card.mjs [--theme name] [--out file] [--data cached.json]
// No dependencies; needs Node 18+ for fetch.

import { readFileSync, writeFileSync } from "node:fs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => {
    if (a.startsWith("--")) acc.push([a.slice(2), all[i + 1]]);
    return acc;
  }, [])
);

const THEMES = {
  // Portfolio colors (yuhruh.github.io dark mode)
  portfolio: {
    bg: "#0f1115", surface: "#161920", line: "#262a33", ink: "#e8e9ec", muted: "#9aa1ad",
    accent: "#ff8a73", accentSoft: "#3a1d18",
    levels: ["#1d2028", "#4a2219", "#7d3324", "#c4553e", "#ff8a73"],
  },
  red: {
    bg: "#0d0f14", surface: "#111318", line: "#2a2d35", ink: "#f2f3f5", muted: "#8b909a",
    accent: "#ef2b3c", accentSoft: "#2a0e12",
    levels: ["#1c1e24", "#4a0f17", "#7d1420", "#b81d2c", "#ef2b3c"],
  },
  green: {
    bg: "#0d1117", surface: "#0d1117", line: "#30363d", ink: "#e6edf3", muted: "#8b949e",
    accent: "#39d353", accentSoft: "#0f2a17",
    levels: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  },
  light: {
    bg: "#f7f7f4", surface: "#ffffff", line: "#e3e3dc", ink: "#16181d", muted: "#5a606c",
    accent: "#b8321f", accentSoft: "#fbe9e5",
    levels: ["#ebebe6", "#f4c5ba", "#e4806b", "#c94a33", "#8f2414"],
  },
};

const theme = THEMES[args.theme || "portfolio"];
if (!theme) throw new Error(`Unknown theme: ${args.theme}`);
const heading = args.heading ?? "CONTRIBUTIONS, LAST 12 MONTHS";

const QUERY = `query {
  viewer {
    contributionsCollection {
      totalCommitContributions totalPullRequestContributions
      totalIssueContributions totalPullRequestReviewContributions
      restrictedContributionsCount
      commitContributionsByRepository(maxRepositories: 100) { repository { isPrivate } contributions { totalCount } }
      pullRequestContributionsByRepository(maxRepositories: 100) { repository { isPrivate } contributions { totalCount } }
      issueContributionsByRepository(maxRepositories: 100) { repository { isPrivate } contributions { totalCount } }
      pullRequestReviewContributionsByRepository(maxRepositories: 100) { repository { isPrivate } contributions { totalCount } }
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel weekday } }
      }
    }
  }
}`;

async function fetchData() {
  if (args.data) return JSON.parse(readFileSync(args.data, "utf8"));
  const token = process.env.GH_TOKEN;
  if (!token) throw new Error("Set GH_TOKEN (a token for the profile owner).");
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "contrib-card" },
    body: JSON.stringify({ query: QUERY }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors || json));
  return json.data.viewer.contributionsCollection;
}

function stats(c) {
  const weeks = c.contributionCalendar.weeks;
  const days = weeks.flatMap((w) => w.contributionDays);
  let longest = 0, run = 0;
  for (const d of days) {
    run = d.contributionCount > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // Current streak: today may still be empty, so start from yesterday in that case.
  let i = days.length - 1;
  if (days[i].contributionCount === 0) i--;
  let current = 0;
  while (i >= 0 && days[i].contributionCount > 0) { current++; i--; }
  return {
    total: c.contributionCalendar.totalContributions,
    commits: c.totalCommitContributions,
    prs: c.totalPullRequestContributions,
    issues: c.totalIssueContributions,
    reviews: c.totalPullRequestReviewContributions,
    // Private = everything not in a public repo. Private repos may be missing from the per-repo
    // lists (a read:user token sees them only in the totals), so subtract the public ones instead.
    private: c.restrictedContributionsCount
      + c.totalCommitContributions + c.totalPullRequestContributions
      + c.totalIssueContributions + c.totalPullRequestReviewContributions
      - [
        "commitContributionsByRepository", "pullRequestContributionsByRepository",
        "issueContributionsByRepository", "pullRequestReviewContributionsByRepository",
      ].reduce((sum, k) => sum + (c[k] || [])
        .filter((r) => !r.repository.isPrivate)
        .reduce((a, r) => a + r.contributions.totalCount, 0), 0),
    current, longest,
    best: Math.max(...days.map((d) => d.contributionCount)),
    active: days.filter((d) => d.contributionCount > 0).length,
    weeks,
  };
}

const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const fmt = (n) => n.toLocaleString("en-US");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(s) {
  const t = theme;
  const W = 900, pad = 40, cell = 12, gap = 3;
  const gridTop = 220;
  const gridW = s.weeks.length * (cell + gap) - gap;
  const gx = pad + (W - 2 * pad - gridW) / 2;
  const H = gridTop + 7 * (cell + gap) - gap + 60;
  const c = 18; // chamfer size
  const font = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`;
  const updated = new Date().toISOString().slice(0, 10);

  const statCell = (x, y, label, value) => `
    <text x="${x}" y="${y}" class="lbl">${esc(label)}</text>
    <text x="${x}" y="${y + 28}" class="val">${esc(value)}</text>`;

  const cols = [pad + 250, pad + 390, pad + 530, pad + 670];
  const top = [
    ["Commits", fmt(s.commits)], ["Pull requests", fmt(s.prs)],
    ["Issues", fmt(s.issues)], ["Reviews", fmt(s.reviews)],
  ];
  const bottom = [
    ["Current streak", `${s.current} days`], ["Longest streak", `${s.longest} days`],
    ["Private", fmt(s.private)], ["Best day", fmt(s.best)],
  ];

  let cells = "";
  s.weeks.forEach((w, wi) => {
    for (const d of w.contributionDays) {
      const x = gx + wi * (cell + gap);
      const y = gridTop + d.weekday * (cell + gap);
      cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2" fill="${t.levels[LEVEL[d.contributionLevel] ?? 0]}"><title>${d.date}: ${d.contributionCount}</title></rect>`;
    }
  });

  const legendY = H - 28;
  const legend = t.levels
    .map((f, i) => `<rect x="${W - pad - 40 - (5 - i) * 15}" y="${legendY - 10}" width="11" height="11" rx="2" fill="${f}"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${fmt(s.total)} GitHub contributions in the last 12 months">
  <style>
    text { font-family: ${font}; fill: ${t.ink}; }
    .lbl { font-size: 13px; fill: ${t.muted}; }
    .val { font-size: 22px; font-weight: 700; }
    .head { font-size: 12px; font-weight: 700; letter-spacing: 2.5px; fill: ${t.accent}; }
    .small { font-size: 12px; fill: ${t.muted}; }
  </style>
  <path d="M${c} 0 H${W} V${H - c} L${W - c} ${H} H0 V${c} Z" fill="${t.surface}" stroke="${t.line}"/>
  <path d="M0 ${c + 40} V${c} L${c} 0 H${c + 120}" fill="none" stroke="${t.accent}" stroke-width="3"/>
  <path d="M${W - 80} 0 H${W} V12" fill="none" stroke="${t.accent}" stroke-width="3"/>
  <text x="${pad}" y="${pad + 12}" class="head">${esc(heading)}</text>
  <text x="${W - pad}" y="${pad + 12}" class="small" text-anchor="end">Updated ${updated} UTC</text>
  <text x="${pad - 2}" y="${pad + 92}" font-size="68" font-weight="800" letter-spacing="-1">${fmt(s.total)}</text>
  <text x="${pad}" y="${pad + 120}" class="lbl">Public + private</text>
  ${top.map(([l, v], i) => statCell(cols[i], pad + 50, l, v)).join("")}
  ${bottom.map(([l, v], i) => statCell(cols[i], pad + 110, l, v)).join("")}
  ${cells}
  <text x="${pad}" y="${legendY}" class="small">${s.active} active days in the last year</text>
  <text x="${W - pad - 40 - 5 * 15 - 8}" y="${legendY}" class="small" text-anchor="end">Less</text>
  ${legend}
  <text x="${W - pad}" y="${legendY}" class="small" text-anchor="end">More</text>
</svg>
`;
}

const data = await fetchData();
if (args["save-data"]) writeFileSync(args["save-data"], JSON.stringify(data));
writeFileSync(args.out || "contributions.svg", render(stats(data)));
console.log(`Wrote ${args.out || "contributions.svg"}`);
