import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  type ExperienceItem,
  type ProjectItem,
  type StackGroup,
} from "@/data/portfolio";

export interface ProfileData {
  name: string;
  role: string;
  experience: string;
  location: string;
  availability: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  x: string;
  xLabel: string;
  logoUrl: string;
  resumeUrl: string;
  heroHeadline: string;
  heroSubline: string;
}

export interface PortfolioData {
  profile: ProfileData;
  projects: ProjectItem[];
  experience: ExperienceItem[];
  stack: StackGroup[];
  source: "sheet" | "fallback";
}

/** Minimal RFC-4180 CSV parser (handles quoted fields, commas, and newlines). */
function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < csv.length; i++) {
    const ch = csv[i];
    const next = csv[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n") {
      row.push(field.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") {
      field += ch;
    }
  }

  row.push(field.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

function toRecords(csv: string): Record<string, string>[] {
  const rows = parseCsv(csv);
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).map((cells) => {
    const rec: Record<string, string> = {};
    headers.forEach((header, idx) => {
      rec[header] = cells[idx] ?? "";
    });
    return rec;
  });
}

async function fetchSheetTab(
  sheetId: string,
  tabName: string
): Promise<Record<string, string>[] | null> {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(
    sheetId
  )}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const text = await res.text();
    if (!text.trim()) return null;
    return toRecords(text);
  } catch {
    return null;
  }
}

function splitList(value: string): string[] {
  return value
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseMetrics(value: string): { label: string; value: string }[] {
  return splitList(value)
    .map((pair) => {
      const [label, ...rest] = pair.split(":");
      if (!label || rest.length === 0) return null;
      return { label: label.trim(), value: rest.join(":").trim() };
    })
    .filter((m): m is { label: string; value: string } => m !== null);
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim();

  if (!sheetId) {
    return {
      profile: { ...PROFILE },
      projects: PROJECTS,
      experience: EXPERIENCE,
      stack: STACK_GROUPS,
      source: "fallback",
    };
  }

  const [profileRows, projectRows, expRows, stackRows] = await Promise.all([
    fetchSheetTab(sheetId, "Profile"),
    fetchSheetTab(sheetId, "Projects"),
    fetchSheetTab(sheetId, "Experience"),
    fetchSheetTab(sheetId, "Stack"),
  ]);

  let usedSheet = false;

  // Profile tab: columns key | value
  const profile: ProfileData = { ...PROFILE };
  if (profileRows && profileRows.length > 0) {
    usedSheet = true;
    for (const row of profileRows) {
      const key = row.key as keyof ProfileData;
      const val = row.value;
      if (key && val && key in profile) {
        // Guard against Google Drive links which block anonymous/incognito hotlinking
        if (
          (key === "logoUrl" || key === "resumeUrl") &&
          val.includes("drive.google.com")
        ) {
          continue;
        }
        profile[key] = val;
      }
    }
  }

  // Projects tab: index | id | title | category | year | role | summary | architecture | metrics | stack | highlight
  const projects: ProjectItem[] =
    projectRows && projectRows.length > 0
      ? (() => {
          usedSheet = true;
          return projectRows
            .filter((r) => r.title)
            .map((r, i) => ({
              id: r.id || `project-${i + 1}`,
              index: r.index || String(i + 1).padStart(2, "0"),
              title: r.title,
              category: r.category || "Engineering",
              year: r.year || "",
              role: r.role || "Frontend Engineer",
              summary: r.summary || "",
              architecture: r.architecture || "",
              metrics: parseMetrics(r.metrics || ""),
              stack: splitList(r.stack || ""),
              highlight: r.highlight || undefined,
            }));
        })()
      : PROJECTS;

  // Experience tab: index | id | company | role | period | location | summary | bullets | tags
  const experience: ExperienceItem[] =
    expRows && expRows.length > 0
      ? (() => {
          usedSheet = true;
          return expRows
            .filter((r) => r.company)
            .map((r, i) => ({
              id: r.id || `exp-${i + 1}`,
              index: r.index || String(i + 1).padStart(2, "0"),
              company: r.company,
              role: r.role || "",
              period: r.period || "",
              location: r.location || "",
              summary: r.summary || "",
              bullets: splitList(r.bullets || ""),
              tags: splitList(r.tags || ""),
            }));
        })()
      : EXPERIENCE;

  // Stack tab: index | title | items
  const stack: StackGroup[] =
    stackRows && stackRows.length > 0
      ? (() => {
          usedSheet = true;
          return stackRows
            .filter((r) => r.title)
            .map((r, i) => ({
              index: r.index || String(i + 1).padStart(2, "0"),
              title: r.title,
              items: splitList(r.items || ""),
            }));
        })()
      : STACK_GROUPS;

  return {
    profile,
    projects,
    experience,
    stack,
    source: usedSheet ? "sheet" : "fallback",
  };
}
