import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getIndexRows } from "@/lib/data";
import { formatNumber, formatUSD, gradeColor } from "@/lib/utils";

export const metadata = {
  title: "Leaderboard — Biyard Launchpad",
};

export default function LeaderboardPage() {
  const rows = getIndexRows();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            Public Leaderboard
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            인덱스 리더보드
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Launchpad 등급, 백킹 비율, 매월 적립되는 트레져리, 그리고 홀더 수까지 —
            기업의 web3 가치를 한눈에 비교할 수 있습니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <Badge variant="outline">Industry · All</Badge>
          <Badge variant="outline">Region · All</Badge>
          <Badge variant="outline">Backing ≥ 0%</Badge>
        </div>
      </div>

      {/* Summary stats */}
      <div className="mb-8 grid gap-3 sm:grid-cols-4">
        <StatPill label="Indexed Companies" value={rows.length.toString()} />
        <StatPill
          label="Treasury TVL"
          value={formatUSD(
            rows.reduce(
              (acc, r) => acc + r.backingRatio * r.holders * 8, // mock TVL approximation
              0
            ) + 720_000_000 // include uniswap baseline
          )}
        />
        <StatPill
          label="Avg backing"
          value={
            (
              (rows.reduce((a, r) => a + r.backingRatio, 0) / rows.length) *
              100
            ).toFixed(0) + "%"
          }
        />
        <StatPill
          label="우리 서비스 사용 기업"
          value={
            rows.filter((r) => r.ourClient).length + " / " + rows.length
          }
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-background">
        <div className="grid grid-cols-12 gap-3 border-b border-border bg-surface px-5 py-3 text-xs font-medium uppercase tracking-wider text-muted">
          <div className="col-span-1">#</div>
          <div className="col-span-4">기업</div>
          <div className="col-span-1 text-right">등급</div>
          <div className="col-span-1 text-right">점수</div>
          <div className="col-span-2">백킹</div>
          <div className="col-span-1 text-right">월 매출</div>
          <div className="col-span-1 text-right">홀더</div>
          <div className="col-span-1 text-right">30d</div>
        </div>

        {rows.map((r, idx) => (
          <Link
            key={r.id}
            href={`/c/${r.id}`}
            className="grid grid-cols-12 items-center gap-3 border-b border-border px-5 py-4 transition-colors last:border-b-0 hover:bg-surface"
          >
            <div className="col-span-1 font-mono text-sm text-muted">
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="col-span-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-border text-base">
                {r.logoChar}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold tracking-tight">
                    {r.name}
                  </span>
                  {r.ourClient && (
                    <span className="rounded-sm bg-accent px-1 py-0.5 text-[9px] font-bold tracking-widest text-accent-ink">
                      LAUNCHPAD
                    </span>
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
                  "rounded-md px-2 py-0.5 text-xs font-semibold " +
                  gradeColor(r.grade)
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
              <Progress
                value={r.backingRatio * 100}
                barClassName="bg-accent"
              />
            </div>
            <div className="font-mono col-span-1 text-right text-sm">
              {formatUSD(r.monthlyRevenueUSD)}
            </div>
            <div className="font-mono col-span-1 text-right text-sm">
              {formatNumber(r.holders)}
            </div>
            <div className="col-span-1 flex items-center justify-end gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-positive" />
              <span className="font-mono text-positive">
                +{r.delta30d.toFixed(1)}
              </span>
              <ArrowUpRight className="h-3 w-3 text-muted-2 ml-1" />
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-xs text-muted">
        * 본 페이지는 mockup 데모이며, 표시되는 모든 수치는 예시값입니다.
      </p>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background px-5 py-4">
      <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
      <p className="font-mono mt-1 text-2xl font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}
