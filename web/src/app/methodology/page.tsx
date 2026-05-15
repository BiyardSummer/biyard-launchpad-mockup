import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PILLARS } from "@/lib/data";

export const metadata = { title: "Methodology — Biyard Launchpad" };

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <p className="text-xs uppercase tracking-widest text-muted">
        Methodology
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
        Biyard Launchpad Index는 무엇을, 어떻게 측정하는가
      </h1>
      <p className="mt-4 max-w-3xl text-muted">
        Biyard Launchpad의 토큰 가치 인덱스는 기업이 web3 상에서 보유한
        신뢰·관계·자산의 가치를 정량화합니다. 트레져리 백킹 메커니즘과 그 위에서
        생성되는 온체인·오라클 데이터를 결합해, 기존 평가체계가 보지 못하던
        가치를 단일 점수(0–100)로 환산합니다.
      </p>

      {/* Formula */}
      <Card className="mt-10">
        <CardHeader>
          <CardTitle>최종 점수</CardTitle>
        </CardHeader>
        <CardBody>
          <p className="font-mono rounded-lg bg-foreground p-4 text-sm text-background">
            Score = 0.25·TB + 0.25·CP + 0.20·EG + 0.15·CT + 0.15·MR
          </p>
          <p className="mt-3 text-xs text-muted">
            각 메트릭을 0–100으로 정규화 후 가중합. 등급 표기는 T1 (80+) / T2
            (65+) / T3 (50+) / T4 (35+) / T5.
          </p>
        </CardBody>
      </Card>

      {/* 5 pillars */}
      <h2 className="font-display mt-12 text-2xl font-semibold tracking-tight">
        5-Pillar 구조
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {PILLARS.map((p) => (
          <Card key={p.key}>
            <CardHeader>
              <CardTitle>
                {p.key} · {p.short}
              </CardTitle>
              <Badge variant={p.key === "TB" ? "accent" : "muted"}>
                {(p.weight * 100).toFixed(0)}%
              </Badge>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-muted">{PILLAR_DESC[p.key]}</p>
              <ul className="mt-4 space-y-1 text-xs">
                {PILLAR_METRICS[p.key].map((m, i) => (
                  <li
                    key={i}
                    className="flex items-start justify-between gap-3"
                  >
                    <span className="text-foreground">{m.label}</span>
                    <span className="text-muted">{m.hint}</span>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Treasury mechanism */}
      <h2 className="font-display mt-12 text-2xl font-semibold tracking-tight">
        Treasury Mechanism
      </h2>
      <p className="mt-2 text-muted">
        Biyard Launchpad의 신뢰 코어. 기업이 자사 토큰의 바닥가를 실질적으로
        보장하는 장치입니다.
      </p>
      <Card className="mt-4">
        <CardBody>
          <ol className="space-y-4">
            <Step
              n="01"
              t="적립 룰 설정"
              d="기업은 매월 매출의 X% · 마케팅비의 Y% · 또는 고정 금액을 USDC로 환전·락인할 것을 약속합니다."
            />
            <Step
              n="02"
              t="오라클 검증 · 자동 환전"
              d="PG·ERP 오라클이 매월 정해진 날 실적을 검증하면, 트레져리 컨트랙트가 USDC를 자동으로 매입해 락인합니다."
            />
            <Step
              n="03"
              t="플로어 가격 산출"
              d="이론적 플로어 가격 = 트레져리 USDC 잔고 / 유통 토큰 수. 누구나 온체인에서 검증 가능합니다."
            />
            <Step
              n="04"
              t="환매 (Redemption)"
              d="유저는 언제든 자신의 토큰을 플로어 가격에 트레져리에 환매할 수 있습니다."
            />
            <Step
              n="05"
              t="인출 투명성"
              d="기업이 트레져리에서 인출할 경우 사전 공지와 사유 명시가 필수입니다. 모든 이력은 공개 페이지에 자동 기록됩니다."
            />
          </ol>
        </CardBody>
      </Card>

      {/* Oracle */}
      <h2 className="font-display mt-12 text-2xl font-semibold tracking-tight">
        Oracle Integration
      </h2>
      <p className="mt-2 text-muted">
        web2에서 검증된 파생 메트릭만 온체인에 기록해, 영업기밀을 보호하면서도
        평가 신뢰도를 유지합니다.
      </p>
      <Card className="mt-4">
        <CardBody>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <SourceBox
              title="온체인"
              items={["토큰 컨트랙트", "트레져리 컨트랙트 (직접 조회)"]}
              trust={100}
            />
            <SourceBox
              title="오라클 (web2)"
              items={["PG 결제", "ERP 매출", "GA 트래픽"]}
              trust={75}
            />
            <SourceBox
              title="자기보고"
              items={["감사 보고서", "법인 서류"]}
              trust={55}
            />
          </div>
        </CardBody>
      </Card>

      {/* Notes */}
      <Card className="mt-8 border-foreground">
        <CardBody className="text-sm">
          <p className="font-semibold tracking-tight">
            본 mockup의 모든 수치는 예시값입니다.
          </p>
          <p className="mt-2 text-muted">
            인덱스 가중치·세부 메트릭은 시장 피드백과 데이터 보정 결과에 따라
            조정됩니다. 가중치 조정의 변경 이력은 공개 changelog로 공시할
            예정입니다.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}

const PILLAR_DESC: Record<string, string> = {
  TB: "토큰의 바닥가를 떠받치는 스테이블코인 트레져리의 규모, 약속 준수율, 인출 투명성. 우리 서비스의 차별화 코어.",
  CP: "토큰 홀더의 두께와 분포, 평균 홀딩 기간. 기업이 가진 web3 상의 '주주층'의 질.",
  EG: "토큰을 실제로 쓰는 사용자 수와 빈도. 토큰이 단순 보유에 그치지 않고 제품·커뮤니티에 녹아있는 정도.",
  CT: "오라클로 들어오는 실제 매출·트래픽. 토큰 외부의 사업 실체를 평가에 반영.",
  MR: "공시·감사·법적 준비도. STO/ICO 상장 시장으로 갈 수 있는 운영 성숙도.",
};

const PILLAR_METRICS: Record<string, { label: string; hint: string }[]> = {
  TB: [
    { label: "TB1 백킹 비율", hint: "Treasury / Market cap" },
    { label: "TB2 트레져리 성장률", hint: "월간 순적립 속도" },
    { label: "TB3 약속 준수율", hint: "실제 / 약속" },
    { label: "TB4 적립 일관성", hint: "월별 발생률" },
    { label: "TB5 인출 투명성", hint: "사전 공지 비율" },
  ],
  CP: [
    { label: "CP1 활성 홀더", hint: "30일 잔고>0" },
    { label: "CP2 분포 평등성", hint: "Gini⁻¹" },
    { label: "CP3 평균 홀딩 기간", hint: "Months" },
    { label: "CP4 신규 홀더 유입률", hint: "월간" },
  ],
  EG: [
    { label: "EG1 월간 활성 토큰 사용자", hint: "MAU" },
    { label: "EG2 리텐션", hint: "D30" },
    { label: "EG3 토큰 트랜잭션 빈도", hint: "TX / user" },
    { label: "EG4 커뮤니티 참여", hint: "거버넌스 등" },
  ],
  CT: [
    { label: "CT1 반복 현금흐름", hint: "오라클 매출" },
    { label: "CT2 매출 성장률", hint: "QoQ" },
    { label: "CT3 web2 MAU", hint: "GA·앱" },
    { label: "CT4 토큰 거래량 / 시총", hint: "유동성" },
  ],
  MR: [
    { label: "MR1 거버넌스 투명성", hint: "공시 빈도" },
    { label: "MR2 컨트랙트 감사", hint: "감사사 수" },
    { label: "MR3 법적 준비도", hint: "KYC/AML" },
    { label: "MR4 토큰 이코노믹스", hint: "락업 등 공개" },
  ],
};

function Step({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <li className="flex items-start gap-4">
      <span className="font-mono mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-foreground text-xs font-bold text-background">
        {n}
      </span>
      <div>
        <p className="font-medium tracking-tight">{t}</p>
        <p className="mt-1 text-sm text-muted">{d}</p>
      </div>
    </li>
  );
}

function SourceBox({
  title,
  items,
  trust,
}: {
  title: string;
  items: string[];
  trust: number;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <p className="text-xs uppercase tracking-widest text-muted">{title}</p>
      <ul className="mt-2 space-y-1 text-sm">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-muted">Trust</span>
          <span className="font-mono">{trust}</span>
        </div>
        <Progress value={trust} barClassName="bg-accent" />
      </div>
    </div>
  );
}
