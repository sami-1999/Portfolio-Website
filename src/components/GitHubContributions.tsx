"use client";

import { useEffect, useState } from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface GitHubContributionsProps {
  username: string;
}

const levelColors = ["bg-white/5", "bg-accent/25", "bg-accent/45", "bg-accent/70", "bg-accent"];
const CELL = 12;
const GAP = 4;
const COLUMN = CELL + GAP;

export default function GitHubContributions({ username }: GitHubContributionsProps) {
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const year = new Date().getFullYear();
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load contributions");
        return res.json();
      })
      .then((json: ContributionsResponse) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  if (error) return null;

  if (!data) {
    return (
      <div className="card p-8">
        <div className="h-4 w-64 bg-white/10 rounded mb-6 animate-pulse"></div>
        <div className="h-28 bg-white/5 rounded animate-pulse"></div>
      </div>
    );
  }

  const days = data.contributions;
  const year = Object.keys(data.total)[0] ?? new Date().getFullYear().toString();
  const total = data.total[year] ?? days.reduce((sum, d) => sum + d.count, 0);

  const weeks: (ContributionDay | null)[][] = [];
  let currentWeek: (ContributionDay | null)[] = [];
  if (days.length) {
    const firstDayOfWeek = new Date(days[0].date).getDay();
    for (let i = 0; i < firstDayOfWeek; i++) currentWeek.push(null);
  }
  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  const monthLabels: { weekIndex: number; label: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIndex) => {
    const firstValid = week.find((d) => d !== null);
    if (firstValid) {
      const month = new Date(firstValid.date).getMonth();
      if (month !== lastMonth) {
        monthLabels.push({ weekIndex, label: new Date(firstValid.date).toLocaleString("en-US", { month: "short" }) });
        lastMonth = month;
      }
    }
  });

  return (
    <div className="card p-8 overflow-x-auto">
      <div className="mx-auto w-fit">
        <p className="text-sm text-slate-300 mb-6">
          <span className="text-accent font-bold">{total}</span> contributions in {year} on{" "}
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            @{username}
          </a>
        </p>

        <div style={{ minWidth: weeks.length * COLUMN }}>
          <div className="relative h-4 mb-1">
            {monthLabels.map(({ weekIndex, label }) => (
              <span
                key={weekIndex}
                className="absolute text-[10px] text-slate-500"
                style={{ left: weekIndex * COLUMN }}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="flex" style={{ gap: GAP }}>
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col" style={{ gap: GAP }}>
                {week.map((day, dayIndex) => (
                  <div
                    key={dayIndex}
                    title={day ? `${day.count} contributions on ${day.date}` : undefined}
                    className={`rounded-sm ${day ? levelColors[day.level] : "bg-transparent"}`}
                    style={{ width: CELL, height: CELL }}
                  ></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
