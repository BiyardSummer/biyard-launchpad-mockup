"use client";

import { useState } from "react";
import { Check, Pencil, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { COMPANIES } from "@/lib/data";
import { formatUSD } from "@/lib/utils";
import { DepositsBar, PriceFloorChart } from "@/components/charts";

export default function TreasuryPage() {
  const c = COMPANIES.find((c) => c.id === "aewol-appadeul")!;
  const [revenuePct, setRevenuePct] = useState(
    c.commitmentRule?.revenuePct ?? 5
  );
  const [marketingPct, setMarketingPct] = useState(
    c.commitmentRule?.marketingPct ?? 10
  );
  const [editing, setEditing] = useState(false);
  const latest = c.treasury.balanceHistory[c.treasury.balanceHistory.length - 1];

  return (
    <div>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            Treasury Management
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            트레져리 관리
          </h1>
          <p className="mt-2 text-sm text-muted">
            적립 룰을 설정하면, 매월 자동으로 PG 오라클이 검증하고 USDC로
            환전·락인합니다.
          </p>
        </div>
        <Badge variant="outline">
          <ShieldCheck className="h-3 w-3" /> Onchain · {c.treasuryContract}
        </Badge>
      </div>

      {/* Headline metrics */}
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        <Stat label="Treasury 잔고" value={formatUSD(latest.balance)} />
        <Stat label="백킹 비율" value="68%" accent />
        <Stat label="플로어 가격" value={"$" + latest.floor.toFixed(4)} />
        <Stat
          label="이번 달 적립 예정"
          value={formatUSD(73_500)}
          sub="28일 자동 환전"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Commitment Rule editor */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>적립 룰 (Commitment Rule)</CardTitle>
            <button
              onClick={() => setEditing((e) => !e)}
              className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted hover:text-foreground"
            >
              {editing ? (
                <>
                  <Check className="h-3 w-3" /> 저장
                </>
              ) : (
                <>
                  <Pencil className="h-3 w-3" /> 수정
                </>
              )}
            </button>
          </CardHeader>
          <CardBody className="space-y-5">
            <RuleSlider
              label="월 매출의"
              suffix="%"
              value={revenuePct}
              setValue={setRevenuePct}
              max={20}
              disabled={!editing}
              estimated={formatUSD(
                (c.monthlyRevenueUSD * revenuePct) / 100
              )}
            />
            <RuleSlider
              label="월 마케팅비의"
              suffix="%"
              value={marketingPct}
              setValue={setMarketingPct}
              max={50}
              disabled={!editing}
              estimated={formatUSD((220_000 * marketingPct) / 100)}
            />
            <div className="rounded-lg bg-surface p-4">
              <p className="text-xs text-muted">예상 월 적립 합계</p>
              <p className="font-mono mt-1 text-2xl font-semibold tracking-tight">
                {formatUSD(
                  (c.monthlyRevenueUSD * revenuePct) / 100 +
                    (220_000 * marketingPct) / 100
                )}
              </p>
            </div>
            <ul className="space-y-2 text-xs text-muted">
              <li className="flex items-start gap-2">
                <Check className="h-3 w-3 mt-0.5 text-positive" /> 매월 28일 PG
                오라클 검증 후 자동 환전
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3 w-3 mt-0.5 text-positive" /> 적립 룰 변경
                시 30일 사전 공지 적용
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3 w-3 mt-0.5 text-positive" /> 유저는 언제든
                플로어 가격에 환매 가능
              </li>
            </ul>
          </CardBody>
        </Card>

        {/* Charts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>적립 이력 & 백킹 추이</CardTitle>
          </CardHeader>
          <CardBody className="space-y-6">
            <div>
              <PriceFloorChart data={c.treasury.balanceHistory} height={220} />
              <div className="mt-2 flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-3 rounded-sm bg-accent" /> 플로어
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-0.5 w-3 bg-foreground" /> 시장가
                </span>
              </div>
            </div>
            <div>
              <DepositsBar data={c.treasury.deposits} height={180} />
              <div className="mt-2 flex items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-accent" /> 매출 기반
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-foreground" />
                  마케팅비 기반
                </span>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Withdrawal */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>인출 이력 (Withdrawals)</CardTitle>
            <Badge variant="muted">TB5</Badge>
          </CardHeader>
          <CardBody>
            <p className="py-6 text-center text-sm text-muted">
              아직 인출 기록이 없습니다.
              <br />
              인출은 항상 사전 공지가 필요하며, 사유는 자동으로 공개 페이지에
              기록됩니다.
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>새 인출 신청</CardTitle>
          </CardHeader>
          <CardBody className="space-y-3">
            <SelectLike label="사유" value="운영비 (Operating)" />
            <SelectLike label="금액 (USDC)" value="0" mono />
            <SelectLike label="사전 공지 기간" value="14일" />
            <Button variant="primary" className="w-full">
              인출 사전 공지 등록
            </Button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        "rounded-xl border px-5 py-4 " +
        (accent
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-background")
      }
    >
      <p
        className={
          "text-xs uppercase tracking-wider " +
          (accent ? "text-background/70" : "text-muted")
        }
      >
        {label}
      </p>
      <p className="font-mono mt-1 text-2xl font-semibold tracking-tight">
        {value}
      </p>
      {sub && (
        <p
          className={
            "mt-1 text-xs " + (accent ? "text-background/70" : "text-muted")
          }
        >
          {sub}
        </p>
      )}
    </div>
  );
}

function RuleSlider({
  label,
  value,
  setValue,
  max,
  suffix,
  estimated,
  disabled,
}: {
  label: string;
  value: number;
  setValue: (v: number) => void;
  max: number;
  suffix: string;
  estimated: string;
  disabled: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label className="text-sm text-muted">{label}</label>
        <span className="font-mono text-xl font-semibold">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-[--color-accent] disabled:opacity-50"
        style={{ accentColor: "#0a0a0a" }}
      />
      <div className="mt-1.5 flex items-center justify-between text-xs text-muted">
        <span>0{suffix}</span>
        <span>
          ≈ <span className="font-mono text-foreground">{estimated}</span> / 월
        </span>
      </div>
      <Progress
        value={(value / max) * 100}
        barClassName="bg-foreground"
        className="mt-2"
      />
    </div>
  );
}

function SelectLike({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <label className="text-xs text-muted">{label}</label>
      <div
        className={
          "mt-1 flex h-10 w-full items-center justify-between rounded-md border border-border bg-surface px-3 text-sm " +
          (mono ? "font-mono" : "")
        }
      >
        <span>{value}</span>
        <span className="text-muted">▾</span>
      </div>
    </div>
  );
}
