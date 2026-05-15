import Link from "next/link";
import { ArrowRight, Building2, LineChart, Search } from "lucide-react";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getIndexRows } from "@/lib/data";
import { formatNumber, formatUSD, gradeColor } from "@/lib/utils";

export default function HomePage() {
  const rows = getIndexRows().slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-dot opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Mockup · 트레져리 백킹 기반 인덱스
            </Badge>
            <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">
              토큰이 신뢰가 되는 순간,
              <br />
              <span className="bg-accent px-1 text-accent-ink">
                기업 가치는 다시 평가된다.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-muted">
              Biyard Launchpad는 기업이 매월 매출·마케팅비의 일부를 스테이블코인으로
              트레져리에 적립하는 백킹 메커니즘과, 그 위에 축적되는 온체인·오라클
              데이터를 통합해 web3 시대의 기업 가치를 단일 지표로 환산합니다.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/leaderboard" variant="primary" size="lg">
                Leaderboard 보기 <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/methodology" variant="outline" size="lg">
                인덱스 방법론
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* 3 페르소나 진입 */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              누구를 위해
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              세 가지 방식의 진입
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <PersonaCard
            href="/issuer/dashboard"
            icon={<Building2 className="h-5 w-5" />}
            label="발행 기업"
            title="우리 토큰을 신뢰 자산으로"
            desc="포인트를 토큰으로 전환하고, 매출·마케팅비를 자동으로 스테이블코인 트레져리에 적립. 백킹 비율과 점수를 한눈에 관리."
            primary
          />
          <PersonaCard
            href="/research"
            icon={<Search className="h-5 w-5" />}
            label="증권사·VC"
            title="저평가 자산을 발굴"
            desc="등급·산업·백킹 비율·현금흐름으로 필터링. 트레져리 이력과 오라클 신뢰도까지 한 화면에서."
          />
          <PersonaCard
            href="/leaderboard"
            icon={<LineChart className="h-5 w-5" />}
            label="일반 투자자"
            title="인덱스로 시장을 본다"
            desc="등급 변동, 백킹 비율, 현금흐름이 누구에게나 공개. 기업 프로필을 둘러보고 워치리스트에 담아보세요."
          />
        </div>
      </section>

      {/* Top index preview */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-muted">
                Live preview
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                인덱스 상위 기업
              </h2>
            </div>
            <Link
              href="/leaderboard"
              className="text-sm text-muted hover:text-foreground"
            >
              전체 리더보드 보기 →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {rows.map((r) => (
              <Link key={r.id} href={`/c/${r.id}`} className="group">
                <Card className="transition-colors hover:border-foreground/40">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-border text-lg">
                        {r.logoChar}
                      </span>
                      <div>
                        <CardTitle className="text-base">{r.name}</CardTitle>
                        <p className="text-xs text-muted">
                          {r.ticker} · {r.industry}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span
                        className={
                          "rounded-md px-2 py-0.5 text-xs font-semibold " +
                          gradeColor(r.grade)
                        }
                      >
                        {r.grade}
                      </span>
                      <span className="font-mono mt-1 text-2xl font-semibold tracking-tight">
                        {r.finalScore.toFixed(1)}
                      </span>
                    </div>
                  </CardHeader>
                  <CardBody className="space-y-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs text-muted">
                        <span>백킹 비율</span>
                        <span className="font-mono text-foreground">
                          {(r.backingRatio * 100).toFixed(0)}%
                        </span>
                      </div>
                      <Progress
                        value={r.backingRatio * 100}
                        barClassName="bg-accent"
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted">
                      <span>월 매출</span>
                      <span className="font-mono text-foreground">
                        {formatUSD(r.monthlyRevenueUSD)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-muted">
                      <span>홀더</span>
                      <span className="font-mono text-foreground">
                        {formatNumber(r.holders)}
                      </span>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mechanism */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              The Mechanism
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              매출이 들어올 때마다,
              <br />
              토큰의 바닥이 두꺼워진다.
            </h2>
            <p className="mt-6 text-muted">
              기업은 매월 매출 또는 마케팅 비용의 일정 비율을 USDC로
              트레져리에 적립합니다. 트레져리 잔고는 토큰 발행량과
              연동되어 <strong className="text-foreground">이론적 플로어 가격</strong>을
              형성하고, 유저는 언제든 그 가격에 환매할 수 있는 권리를 갖습니다.
              결과적으로 기업이 성장할수록 토큰의 신뢰는 자연스럽게 우상향합니다.
            </p>
          </div>
          <div className="space-y-3">
            <MechanismStep
              n="01"
              title="적립 룰 설정"
              desc="매출의 X% · 마케팅비의 Y% · 고정 금액 — 조합 선택"
            />
            <MechanismStep
              n="02"
              title="자동 스테이블코인 환전"
              desc="PG·ERP 오라클이 매월 금액을 검증하면 USDC로 환전·락인"
            />
            <MechanismStep
              n="03"
              title="플로어 가격 산출"
              desc="floor = 트레져리 잔고 / 유통 토큰 수, 누구나 온체인 검증"
            />
            <MechanismStep
              n="04"
              title="인덱스 점수 반영"
              desc="Treasury Backing (TB) · 25% 가중치로 인덱스 점수에 직접 반영"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function PersonaCard({
  href,
  icon,
  label,
  title,
  desc,
  primary,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  title: string;
  desc: string;
  primary?: boolean;
}) {
  return (
    <Link href={href} className="group block">
      <div
        className={
          "h-full rounded-xl border p-6 transition-colors " +
          (primary
            ? "border-foreground bg-foreground text-background hover:bg-foreground/95"
            : "border-border bg-background hover:border-foreground/40")
        }
      >
        <div className="flex items-center gap-2">
          <span
            className={
              "inline-flex h-7 w-7 items-center justify-center rounded-md " +
              (primary ? "bg-accent text-accent-ink" : "bg-surface-2")
            }
          >
            {icon}
          </span>
          <span
            className={
              "text-xs font-medium uppercase tracking-widest " +
              (primary ? "text-background/70" : "text-muted")
            }
          >
            {label}
          </span>
        </div>
        <h3
          className={
            "font-display mt-6 text-xl font-semibold tracking-tight " +
            (primary ? "text-background" : "text-foreground")
          }
        >
          {title}
        </h3>
        <p
          className={
            "mt-2 text-sm " + (primary ? "text-background/70" : "text-muted")
          }
        >
          {desc}
        </p>
        <div
          className={
            "mt-6 inline-flex items-center gap-1 text-sm font-medium " +
            (primary ? "text-accent" : "text-foreground")
          }
        >
          진입하기 <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}

function MechanismStep({
  n,
  title,
  desc,
}: {
  n: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-background p-5">
      <span className="font-mono mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-foreground text-xs font-bold text-background">
        {n}
      </span>
      <div>
        <p className="font-medium tracking-tight">{title}</p>
        <p className="mt-1 text-sm text-muted">{desc}</p>
      </div>
    </div>
  );
}
