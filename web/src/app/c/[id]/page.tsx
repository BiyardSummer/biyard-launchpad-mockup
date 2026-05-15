import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, ShieldCheck, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  COMPANIES,
  finalScore,
  getCompany,
  PILLARS,
  type PillarKey,
} from "@/lib/data";
import { formatNumber, formatUSD, grade, gradeColor } from "@/lib/utils";
import {
  AreaLine,
  DepositsBar,
  HoldersPie,
  PriceFloorChart,
  ScoreGauge,
} from "@/components/charts";

export function generateStaticParams() {
  return COMPANIES.map((c) => ({ id: c.id }));
}

export default async function CompanyPage(props: PageProps<"/c/[id]">) {
  const { id } = await props.params;
  const c = getCompany(id);
  if (!c) notFound();

  const fs = finalScore(c.scores);
  const g = grade(fs);
  const tb1 = c.subMetrics.TB.find((m) => m.key === "TB1");
  const backingPct = tb1 ? parseFloat(tb1.value) : 0;
  const latestBalance =
    c.treasury.balanceHistory[c.treasury.balanceHistory.length - 1];
  const marketCap = c.marketPriceUSD * c.circulatingSupply;

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Link
        href="/leaderboard"
        className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3 w-3" /> Leaderboard로
      </Link>

      {/* HEADER */}
      <div className="mt-4 grid gap-6 border-b border-border pb-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-start gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-xl border border-border text-3xl">
              {c.logoChar}
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {c.name}
                </h1>
                {c.ourClient ? (
                  <Badge variant="accent">Launchpad Treasury</Badge>
                ) : (
                  <Badge variant="outline">Inferred</Badge>
                )}
                <Badge variant="muted">{c.status}</Badge>
              </div>
              <p className="mt-1 text-sm text-muted">
                {c.ticker} · {c.industry} · {c.region} · Chain: {c.tokenChain}
              </p>
              <p className="mt-4 max-w-2xl text-muted">{c.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted">
                <span className="font-mono inline-flex items-center gap-1">
                  Token <span className="text-foreground">{c.tokenContract}</span>
                </span>
                {c.treasuryContract && (
                  <span className="font-mono inline-flex items-center gap-1">
                    Treasury{" "}
                    <span className="text-foreground">
                      {c.treasuryContract}
                    </span>
                  </span>
                )}
                <span className="font-mono inline-flex items-center gap-1">
                  Stablecoin{" "}
                  <span className="text-foreground">
                    {c.treasury.stablecoin}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Score card */}
        <div className="rounded-2xl border border-foreground bg-foreground p-6 text-background">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-background/60">
                Launchpad Score
              </p>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-mono text-6xl font-semibold tracking-tight">
                  {fs.toFixed(1)}
                </span>
                <span className="text-background/60">/ 100</span>
              </div>
              <span
                className={
                  "mt-3 inline-block rounded-md px-2 py-0.5 text-xs font-semibold " +
                  gradeColor(g)
                }
              >
                Grade {g}
              </span>
            </div>
            <ScoreGauge score={fs} size={120} />
          </div>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {PILLARS.map((p) => (
              <div key={p.key} className="text-center">
                <p className="font-mono text-[10px] text-background/60">
                  {p.key}
                </p>
                <p className="font-mono mt-0.5 text-sm font-semibold">
                  {c.scores[p.key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TREASURY PANEL — hero */}
      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              Treasury Panel
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight">
              백킹과 플로어, 우리가 보장하는 신뢰의 코어
            </h2>
          </div>
          <Badge variant="outline">
            <ShieldCheck className="h-3 w-3" /> Verified onchain
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>백킹 비율</CardTitle>
              <Badge variant="muted">TB1</Badge>
            </CardHeader>
            <CardBody>
              <p className="font-mono text-4xl font-semibold tracking-tight">
                {backingPct.toFixed(0)}%
              </p>
              <p className="mt-1 text-xs text-muted">
                Treasury {formatUSD(latestBalance?.balance ?? 0)} / Market cap{" "}
                {formatUSD(marketCap)}
              </p>
              <div className="mt-3">
                <Progress
                  value={Math.min(100, backingPct)}
                  barClassName="bg-accent"
                />
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>이론적 플로어 가격</CardTitle>
              <Badge variant="muted">Derived</Badge>
            </CardHeader>
            <CardBody>
              <p className="font-mono text-4xl font-semibold tracking-tight">
                ${(latestBalance?.floor ?? 0).toFixed(4)}
              </p>
              <p className="mt-1 text-xs text-muted">
                시장 가격: ${c.marketPriceUSD.toFixed(4)} · 프리미엄{" "}
                {(
                  ((c.marketPriceUSD - (latestBalance?.floor ?? 0)) /
                    (latestBalance?.floor || 1)) *
                  100
                ).toFixed(0)}
                %
              </p>
              <p className="mt-3 text-xs text-muted">
                유저는 언제든 트레져리에 플로어 가격으로 환매 가능
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>적립 룰 / 준수율</CardTitle>
              <Badge variant="muted">TB3</Badge>
            </CardHeader>
            <CardBody>
              <div className="space-y-1 text-sm">
                {c.commitmentRule?.revenuePct && (
                  <p>
                    매출의{" "}
                    <span className="font-mono font-semibold">
                      {c.commitmentRule.revenuePct}%
                    </span>{" "}
                    적립
                  </p>
                )}
                {c.commitmentRule?.marketingPct && (
                  <p>
                    마케팅비의{" "}
                    <span className="font-mono font-semibold">
                      {c.commitmentRule.marketingPct}%
                    </span>{" "}
                    적립
                  </p>
                )}
                {!c.commitmentRule && (
                  <p className="text-muted">
                    공식 적립 룰 미설정 (외부 추정)
                  </p>
                )}
              </div>
              <p className="font-mono mt-3 text-2xl font-semibold tracking-tight">
                {c.subMetrics.TB.find((m) => m.key === "TB3")?.value ?? "—"}
              </p>
              <p className="text-xs text-muted">최근 6개월 약속 대비 실제</p>
            </CardBody>
          </Card>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>
                Token Price vs. Treasury-derived Floor (12M)
              </CardTitle>
              <Badge variant="muted">
                <Wallet className="h-3 w-3" /> {c.treasury.stablecoin}
              </Badge>
            </CardHeader>
            <CardBody>
              <PriceFloorChart data={c.treasury.balanceHistory} />
              <div className="mt-2 flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-3 rounded-sm bg-accent" /> 플로어 (트레져리)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-0.5 w-3 bg-foreground" /> 시장 가격
                </span>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>월별 적립 (source별)</CardTitle>
            </CardHeader>
            <CardBody>
              {c.treasury.deposits.length > 0 ? (
                <>
                  <DepositsBar data={c.treasury.deposits} height={180} />
                  <div className="mt-2 flex items-center gap-4 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-sm bg-accent" /> 매출
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-sm bg-foreground" />
                      마케팅비
                    </span>
                  </div>
                </>
              ) : (
                <p className="py-8 text-center text-sm text-muted">
                  공식 적립 룰 미설정 (외부 추정)
                </p>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Withdrawals */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>최근 인출 이력</CardTitle>
              <Badge variant="muted">TB5</Badge>
            </CardHeader>
            <CardBody>
              {c.treasury.withdrawals.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted">
                  인출 이력 없음
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {c.treasury.withdrawals.map((w, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-12 items-center gap-3 py-3 text-sm"
                    >
                      <span className="font-mono col-span-2 text-xs text-muted">
                        {w.date}
                      </span>
                      <span className="col-span-7">
                        {w.reason}
                        <span className="ml-2 text-xs text-muted">
                          · 사전 공지 {w.preannouncedDays}일
                        </span>
                      </span>
                      <span className="font-mono col-span-3 text-right">
                        −{formatUSD(w.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>토큰 / 트레져리 요약</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                <Stat label="유통 토큰" value={formatNumber(c.circulatingSupply)} />
                <Stat label="시가총액" value={formatUSD(marketCap)} />
                <Stat label="시장 가격" value={"$" + c.marketPriceUSD.toFixed(4)} />
                <Stat
                  label="플로어 가격"
                  value={"$" + (latestBalance?.floor ?? 0).toFixed(4)}
                />
                <Stat
                  label="Treasury 잔고"
                  value={formatUSD(latestBalance?.balance ?? 0)}
                />
                <Stat label="홀더" value={formatNumber(c.holders)} />
                <Stat
                  label="월 매출 (오라클)"
                  value={formatUSD(c.monthlyRevenueUSD)}
                />
                <Stat label="체인" value={c.tokenChain} />
              </div>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* PILLARS */}
      <section className="mt-12">
        <div className="mb-4">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            5-Pillar Breakdown
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight">
            점수의 구성
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {PILLARS.map((p) => (
            <Card key={p.key}>
              <CardHeader className="flex-col items-start gap-1">
                <div className="flex w-full items-center justify-between">
                  <CardTitle className="text-xs uppercase tracking-widest">
                    {p.key}
                  </CardTitle>
                  <Badge variant="muted">{(p.weight * 100).toFixed(0)}%</Badge>
                </div>
                <p className="text-sm font-medium tracking-tight">
                  {p.short}
                </p>
              </CardHeader>
              <CardBody>
                <p className="font-mono text-3xl font-semibold tracking-tight">
                  {c.scores[p.key as PillarKey]}
                </p>
                <Progress
                  className="mt-2"
                  value={c.scores[p.key as PillarKey]}
                  barClassName={p.key === "TB" ? "bg-accent" : "bg-foreground"}
                />
                <ul className="mt-4 space-y-2">
                  {c.subMetrics[p.key as PillarKey].map((sm) => (
                    <li
                      key={sm.key}
                      className="flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="text-foreground">{sm.label}</p>
                        {sm.hint && (
                          <p className="mt-0.5 text-muted-2">{sm.hint}</p>
                        )}
                      </div>
                      <span className="font-mono shrink-0 text-foreground">
                        {sm.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Time series */}
      <section className="mt-12 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>홀더 추이 (12M)</CardTitle>
            <span className="font-mono text-xs text-muted">
              {formatNumber(c.holders)}
            </span>
          </CardHeader>
          <CardBody>
            <AreaLine data={c.series.holders} height={180} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>MAU 추이 (12M)</CardTitle>
            <span className="font-mono text-xs text-muted">
              {formatNumber(c.series.mau[c.series.mau.length - 1].value)}
            </span>
          </CardHeader>
          <CardBody>
            <AreaLine data={c.series.mau} height={180} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>매출 추이 (12M, 오라클)</CardTitle>
            <span className="font-mono text-xs text-muted">
              {formatUSD(
                c.series.revenue[c.series.revenue.length - 1].value
              )}
            </span>
          </CardHeader>
          <CardBody>
            <AreaLine data={c.series.revenue} height={180} />
          </CardBody>
        </Card>
      </section>

      {/* Holder distribution */}
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>홀더 분포</CardTitle>
            <Badge variant="muted">CP2</Badge>
          </CardHeader>
          <CardBody>
            <HoldersPie
              data={[
                { name: "Top 10", value: Math.round(c.holders * 0.03) },
                { name: "Top 100", value: Math.round(c.holders * 0.07) },
                { name: "Top 1K", value: Math.round(c.holders * 0.15) },
                { name: "Long-tail", value: Math.round(c.holders * 0.75) },
              ]}
            />
            <p className="mt-2 text-xs text-muted">
              Gini⁻¹{" "}
              <span className="font-mono text-foreground">
                {c.subMetrics.CP.find((m) => m.key === "CP2")?.value ?? "—"}
              </span>{" "}
              · 평균 홀딩{" "}
              <span className="font-mono text-foreground">
                {c.subMetrics.CP.find((m) => m.key === "CP3")?.value ?? "—"}
              </span>
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>오라클·데이터 신뢰도</CardTitle>
            <Badge variant="outline">
              <ExternalLink className="h-3 w-3" /> Verified
            </Badge>
          </CardHeader>
          <CardBody>
            <ul className="divide-y divide-border">
              <SourceRow
                name="Treasury Contract"
                source={c.treasuryContract ?? "—"}
                trust={c.treasuryContract ? "high" : "n/a"}
              />
              <SourceRow
                name="Token Contract"
                source={c.tokenContract}
                trust="high"
              />
              <SourceRow
                name="Revenue Oracle"
                source={c.ourClient ? "PG Oracle (verified)" : "Inferred"}
                trust={c.ourClient ? "high" : "med"}
              />
              <SourceRow
                name="Audit Report"
                source={
                  c.subMetrics.MR.find((m) => m.key === "MR2")?.value ?? "—"
                }
                trust="med"
              />
            </ul>
          </CardBody>
        </Card>
      </section>

      {/* CTA */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
        <div>
          <p className="font-display text-xl font-semibold tracking-tight">
            이 기업이 흥미로우신가요?
          </p>
          <p className="mt-1 text-sm text-muted">
            증권사·VC라면 리서치 워크스페이스에서 더 깊게 분석하실 수 있어요.
          </p>
        </div>
        <div className="flex gap-2">
          <LinkButton href="/research" variant="outline">
            리서치 워크스페이스
          </LinkButton>
          <LinkButton href="/leaderboard" variant="primary">
            다른 기업 보기
          </LinkButton>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="font-mono mt-0.5 text-base font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}

function SourceRow({
  name,
  source,
  trust,
}: {
  name: string;
  source: string;
  trust: "high" | "med" | "low" | "n/a";
}) {
  const map = {
    high: { label: "High", cls: "bg-accent text-accent-ink" },
    med: { label: "Med", cls: "bg-surface-2 text-foreground" },
    low: { label: "Low", cls: "bg-surface-2 text-muted" },
    "n/a": { label: "N/A", cls: "bg-surface-2 text-muted-2" },
  } as const;
  const t = map[trust];
  return (
    <li className="grid grid-cols-12 items-center gap-3 py-3 text-sm">
      <span className="col-span-3 text-muted">{name}</span>
      <span className="font-mono col-span-7 truncate text-foreground">
        {source}
      </span>
      <span className="col-span-2 text-right">
        <span
          className={
            "rounded-md px-2 py-0.5 text-[10px] font-semibold tracking-wider " +
            t.cls
          }
        >
          {t.label}
        </span>
      </span>
    </li>
  );
}
