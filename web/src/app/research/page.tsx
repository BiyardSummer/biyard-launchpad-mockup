"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bookmark, Download, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getIndexRows, type IndexRow } from "@/lib/data";
import { formatNumber, formatUSD, gradeColor } from "@/lib/utils";

const INDUSTRIES = ["All", "DeFi / DEX", "F&B · 라이프스타일 (제주)", "Web3 Gaming", "K-Pop 팬 플랫폼", "F&B 체인", "콘텐츠 / 웹툰"];
const REGIONS = ["All", "Korea", "SEA", "Global"];

export default function ResearchPage() {
  const all = getIndexRows();
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState("All");
  const [region, setRegion] = useState("All");
  const [minScore, setMinScore] = useState(0);
  const [minBacking, setMinBacking] = useState(0);
  const [ourOnly, setOurOnly] = useState(false);
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const rows = useMemo(() => {
    return all.filter((r) => {
      if (q && !`${r.name} ${r.ticker}`.toLowerCase().includes(q.toLowerCase()))
        return false;
      if (industry !== "All" && r.industry !== industry) return false;
      if (region !== "All" && r.region !== region) return false;
      if (r.finalScore < minScore) return false;
      if (r.backingRatio * 100 < minBacking) return false;
      if (ourOnly && !r.ourClient) return false;
      return true;
    });
  }, [all, q, industry, region, minScore, minBacking, ourOnly]);

  function toggle(id: string) {
    setPicked((p) => {
      const next = new Set(p);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            Research Workspace · 증권사 / VC
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            기업 스크리너
          </h1>
          <p className="mt-2 text-sm text-muted">
            등급·산업·백킹 비율·현금흐름 등으로 후보 자산을 필터링하고,
            워치리스트에 담아 분석하세요.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Bookmark className="h-3 w-3" /> Watchlist ({picked.size})
          </Button>
          <Button variant="primary" size="sm">
            <Download className="h-3 w-3" /> CSV Export
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>
              <Filter className="mr-1 inline h-3 w-3" /> Filters
            </CardTitle>
          </CardHeader>
          <CardBody className="space-y-5">
            <div>
              <label className="text-xs text-muted">검색</label>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="이름 · 티커"
                className="mt-1 h-9 w-full rounded-md border border-border bg-surface px-3 text-sm outline-none focus:border-foreground"
              />
            </div>
            <div>
              <label className="text-xs text-muted">산업</label>
              <Select
                value={industry}
                setValue={setIndustry}
                options={INDUSTRIES}
              />
            </div>
            <div>
              <label className="text-xs text-muted">지역</label>
              <Select value={region} setValue={setRegion} options={REGIONS} />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label className="text-xs text-muted">최소 점수</label>
                <span className="font-mono text-xs">{minScore}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={minScore}
                onChange={(e) => setMinScore(Number(e.target.value))}
                className="mt-1 w-full"
                style={{ accentColor: "#0a0a0a" }}
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <label className="text-xs text-muted">최소 백킹 (%)</label>
                <span className="font-mono text-xs">{minBacking}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={minBacking}
                onChange={(e) => setMinBacking(Number(e.target.value))}
                className="mt-1 w-full"
                style={{ accentColor: "#0a0a0a" }}
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={ourOnly}
                onChange={(e) => setOurOnly(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              Launchpad Treasury 사용 기업만
            </label>
          </CardBody>
        </Card>

        {/* Results */}
        <div>
          <div className="mb-3 flex items-center justify-between text-xs text-muted">
            <span>{rows.length} 곳 발견</span>
            <span>정렬: 점수 ▾</span>
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="grid grid-cols-12 gap-3 border-b border-border bg-surface px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted">
              <div className="col-span-1"></div>
              <div className="col-span-4">기업</div>
              <div className="col-span-1 text-right">등급</div>
              <div className="col-span-1 text-right">점수</div>
              <div className="col-span-2">백킹</div>
              <div className="col-span-1 text-right">매출</div>
              <div className="col-span-1 text-right">홀더</div>
              <div className="col-span-1 text-right">30d</div>
            </div>
            {rows.length === 0 && (
              <p className="px-4 py-12 text-center text-sm text-muted">
                조건에 맞는 기업이 없습니다.
              </p>
            )}
            {rows.map((r) => (
              <ResearchRow
                key={r.id}
                r={r}
                picked={picked.has(r.id)}
                togglePick={() => toggle(r.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResearchRow({
  r,
  picked,
  togglePick,
}: {
  r: IndexRow;
  picked: boolean;
  togglePick: () => void;
}) {
  return (
    <div className="grid grid-cols-12 items-center gap-3 border-b border-border px-4 py-3 last:border-b-0 hover:bg-surface">
      <div className="col-span-1">
        <button
          onClick={togglePick}
          className={
            "grid h-7 w-7 place-items-center rounded-md border transition-colors " +
            (picked
              ? "border-foreground bg-foreground text-background"
              : "border-border bg-background hover:border-foreground")
          }
        >
          <Bookmark className="h-3 w-3" />
        </button>
      </div>
      <div className="col-span-4 flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-md border border-border text-base">
          {r.logoChar}
        </span>
        <div>
          <div className="flex items-center gap-2">
            <Link
              href={`/c/${r.id}`}
              className="text-sm font-semibold tracking-tight hover:underline"
            >
              {r.name}
            </Link>
            {r.ourClient && (
              <Badge variant="accent" className="text-[9px]">
                LAUNCHPAD
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted">
            {r.ticker} · {r.industry} · {r.region}
          </p>
        </div>
      </div>
      <div className="col-span-1 text-right">
        <span
          className={
            "rounded-md px-2 py-0.5 text-xs font-semibold " + gradeColor(r.grade)
          }
        >
          {r.grade}
        </span>
      </div>
      <div className="font-mono col-span-1 text-right text-base font-semibold">
        {r.finalScore.toFixed(1)}
      </div>
      <div className="col-span-2">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-muted">백킹</span>
          <span className="font-mono">
            {(r.backingRatio * 100).toFixed(0)}%
          </span>
        </div>
        <Progress value={r.backingRatio * 100} barClassName="bg-accent" />
      </div>
      <div className="font-mono col-span-1 text-right text-xs">
        {formatUSD(r.monthlyRevenueUSD)}
      </div>
      <div className="font-mono col-span-1 text-right text-xs">
        {formatNumber(r.holders)}
      </div>
      <div className="font-mono col-span-1 text-right text-xs text-positive">
        +{r.delta30d.toFixed(1)}
      </div>
    </div>
  );
}

function Select({
  value,
  setValue,
  options,
}: {
  value: string;
  setValue: (v: string) => void;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="mt-1 h-9 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none focus:border-foreground"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
