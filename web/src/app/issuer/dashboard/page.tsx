import Link from "next/link";
import { ArrowRight, ChevronUp, Database, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { finalScore, getCompany, PILLARS } from "@/lib/data";
import { formatNumber, formatUSD, grade, gradeColor } from "@/lib/utils";
import { AreaLine, PriceFloorChart, ScoreGauge } from "@/components/charts";

export default function IssuerDashboard() {
  const c = getCompany("aewol-appadeul")!;
  const fs = finalScore(c.scores);
  const g = grade(fs);
  const latest = c.treasury.balanceHistory[c.treasury.balanceHistory.length - 1];
  const prev = c.treasury.balanceHistory[c.treasury.balanceHistory.length - 2];
  const delta = latest.balance - (prev?.balance ?? latest.balance);

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            Welcome back
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            애월아빠들 Dashboard
          </h1>
        </div>
        <LinkButton href="/c/aewol-appadeul" variant="outline" size="sm">
          공개 프로필 보기 <ArrowRight className="h-3 w-3" />
        </LinkButton>
      </div>

      {/* score banner */}
      <Card className="mb-6 overflow-hidden">
        <div className="grid items-center gap-6 px-6 py-6 lg:grid-cols-[1fr_auto_1fr]">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              현재 Launchpad 점수
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-6xl font-semibold tracking-tight">
                {fs.toFixed(1)}
              </span>
              <span className="text-muted">/ 100</span>
              <span
                className={
                  "rounded-md px-2 py-0.5 text-xs font-semibold " +
                  gradeColor(g)
                }
              >
                {g}
              </span>
            </div>
            <p className="mt-2 text-sm text-positive">
              <ChevronUp className="inline h-4 w-4" /> +4.2 (지난 30일)
            </p>
          </div>
          <ScoreGauge score={fs} size={140} />
          <div className="grid grid-cols-5 gap-2">
            {PILLARS.map((p) => (
              <div
                key={p.key}
                className="rounded-lg border border-border bg-surface px-2 py-3 text-center"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {p.key}
                </p>
                <p className="font-mono mt-1 text-base font-semibold">
                  {c.scores[p.key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Treasury summary + charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Treasury 잔고</CardTitle>
            <Badge variant="muted">
              <Wallet className="h-3 w-3" /> USDC
            </Badge>
          </CardHeader>
          <CardBody>
            <p className="font-mono text-3xl font-semibold tracking-tight">
              {formatUSD(latest.balance)}
            </p>
            <p className="mt-1 text-xs text-positive">
              <ChevronUp className="inline h-3 w-3" /> +{formatUSD(delta)} 이번달
            </p>
            <div className="mt-4">
              <p className="text-xs text-muted">백킹 비율</p>
              <div className="mt-1 flex items-center gap-2">
                <Progress value={68} barClassName="bg-accent" />
                <span className="font-mono text-sm">68%</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>플로어 가격</CardTitle>
            <Badge variant="muted">Derived</Badge>
          </CardHeader>
          <CardBody>
            <p className="font-mono text-3xl font-semibold tracking-tight">
              ${latest.floor.toFixed(4)}
            </p>
            <p className="mt-1 text-xs text-muted">
              시장가 ${c.marketPriceUSD.toFixed(4)} (프리미엄 +50%)
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>이번 달 자동 적립 예정</CardTitle>
            <Badge variant="muted">
              <Database className="h-3 w-3" /> Oracle
            </Badge>
          </CardHeader>
          <CardBody>
            <p className="font-mono text-3xl font-semibold tracking-tight">
              {formatUSD(73_500)}
            </p>
            <p className="mt-1 text-xs text-muted">
              매출 5% + 마케팅 10% · 28일 자동 환전
            </p>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>토큰 가격 vs 플로어</CardTitle>
          </CardHeader>
          <CardBody>
            <PriceFloorChart data={c.treasury.balanceHistory} height={220} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>홀더 추이</CardTitle>
            <span className="font-mono text-xs text-muted">
              {formatNumber(c.holders)} 홀더
            </span>
          </CardHeader>
          <CardBody>
            <AreaLine data={c.series.holders} height={220} />
          </CardBody>
        </Card>
      </div>

      {/* Improve score */}
      <div className="mt-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-semibold tracking-tight">
            점수를 더 올리려면
          </h2>
          <Link
            href="/issuer/improve"
            className="text-sm text-muted hover:text-foreground"
          >
            전체 가이드 보기 →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Suggestion
            tag="CP3 평균 홀딩 기간"
            title="홀딩 인센티브 도입"
            desc="3개월 이상 홀딩 시 멤버십 혜택 부여 → CP3 추가 가능 추정 +8점"
          />
          <Suggestion
            tag="EG3 트랜잭션 빈도"
            title="오프라인 결제 토큰 페이백"
            desc="매장 결제 시 1% 토큰 캐시백 → EG3 추가 가능 추정 +6점"
          />
          <Suggestion
            tag="MR2 컨트랙트 감사"
            title="2차 감사 진행"
            desc="외부 감사사 1곳 추가 → MR2 추가 가능 추정 +5점"
          />
        </div>
      </div>
    </div>
  );
}

function Suggestion({
  tag,
  title,
  desc,
}: {
  tag: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-5">
      <Badge variant="outline" className="mb-3">
        {tag}
      </Badge>
      <p className="text-sm font-semibold tracking-tight">{title}</p>
      <p className="mt-1 text-xs text-muted">{desc}</p>
    </div>
  );
}
