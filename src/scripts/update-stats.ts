/**
 * Fetches network-wide Bluesky statistics and stores a monthly snapshot in
 * src/data/bluesky-stats.json, which powers /bluesky-statistics.
 *
 * Source: Jaz's public Bluesky stats (https://bsky.jazco.dev/stats), the same
 * data behind several user counters. Refresh with `npm run update-stats`.
 */
import * as fs from "node:fs";

const SOURCE_URL = "https://bsky-search.jazco.io/stats";
const DATA_PATH = "./src/data/bluesky-stats.json";

type DailyRow = {
  date: string;
  num_likes: number;
  num_likers: number;
  num_posters: number;
  num_posts: number;
  num_follows: number;
  num_followers: number;
};

type Snapshot = {
  month: string;
  date: string;
  totalUsers: number;
  totalPosts: number;
  totalFollows: number;
  totalLikes: number;
};

type MonthlyRow = {
  month: string;
  days: number;
  avgDailyPosters: number;
  avgDailyPosts: number;
  avgDailyLikes: number;
  avgDailyFollows: number;
  totalPosts: number;
};

const response = await fetch(SOURCE_URL);
if (!response.ok) throw new Error(`Failed to fetch ${SOURCE_URL}: ${response.status}`);
const stats = (await response.json()) as {
  total_users: number;
  total_posts: number;
  total_follows: number;
  total_likes: number;
  updated_at: string;
  daily_data: DailyRow[];
};

const today = new Date().toISOString().slice(0, 10);
const complete = stats.daily_data.filter((row) => row.date < today);

const byMonth = new Map<string, DailyRow[]>();
for (const row of complete) {
  const month = row.date.slice(0, 7);
  byMonth.set(month, [...(byMonth.get(month) ?? []), row]);
}

const average = (rows: DailyRow[], key: keyof Omit<DailyRow, "date">) =>
  Math.round(rows.reduce((sum, row) => sum + row[key], 0) / rows.length);

const monthly: MonthlyRow[] = [...byMonth.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([month, rows]) => ({
    month,
    days: rows.length,
    avgDailyPosters: average(rows, "num_posters"),
    avgDailyPosts: average(rows, "num_posts"),
    avgDailyLikes: average(rows, "num_likes"),
    avgDailyFollows: average(rows, "num_follows"),
    totalPosts: rows.reduce((sum, row) => sum + row.num_posts, 0),
  }));

const existing = fs.existsSync(DATA_PATH)
  ? (JSON.parse(fs.readFileSync(DATA_PATH, "utf8")) as { snapshots?: Snapshot[] })
  : {};

const snapshot: Snapshot = {
  month: stats.updated_at.slice(0, 7),
  date: stats.updated_at.slice(0, 10),
  totalUsers: stats.total_users,
  totalPosts: stats.total_posts,
  totalFollows: stats.total_follows,
  totalLikes: stats.total_likes,
};

// One snapshot per month: the latest run of the month wins.
const snapshots = [
  ...(existing.snapshots ?? []).filter(({ month }) => month !== snapshot.month),
  snapshot,
].sort((a, b) => a.month.localeCompare(b.month));

fs.mkdirSync("./src/data", { recursive: true });
fs.writeFileSync(
  DATA_PATH,
  `${JSON.stringify(
    {
      source: { name: "Bluesky stats by Jaz", url: "https://bsky.jazco.dev/stats" },
      updatedAt: stats.updated_at,
      totals: snapshot,
      snapshots,
      monthly,
    },
    null,
    2
  )}\n`
);

console.log(
  `Saved ${monthly.length} months and ${snapshots.length} snapshots. Total users: ${stats.total_users}`
);
