import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SUGGESTIONS = [
  {
    metric: "CP3",
    pillar: "Community Power",
    title: "홀딩 인센티브 도입",
    desc: "3개월 이상 토큰을 홀딩한 유저에게 멤버십 혜택을 부여하면, 평균 홀딩 기간이 늘어 CP3 점수가 상승합니다.",
    impact: "+8 estimated",
  },
  {
    metric: "EG3",
    pillar: "Engagement",
    title: "오프라인 결제 토큰 캐시백",
    desc: "매장 결제 시 1% 토큰 페이백을 도입하면 트랜잭션 빈도가 증가합니다.",
    impact: "+6 estimated",
  },
  {
    metric: "MR2",
    pillar: "Market Readiness",
    title: "2차 컨트랙트 감사",
    desc: "외부 감사사 1곳을 추가로 진행하면 MR2가 'multi-audited'로 격상됩니다.",
    impact: "+5 estimated",
  },
  {
    metric: "TB2",
    pillar: "Treasury Backing",
    title: "마케팅비 적립 비율 상향",
    desc: "마케팅비 적립 비율을 10% → 14%로 상향하면 트레져리 성장률(TB2)이 개선됩니다.",
    impact: "+4 estimated",
  },
];

export default function ImprovePage() {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-muted">Improve</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        점수 개선 가이드
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        각 메트릭에 대해, 적용 가능한 액션과 예상 점수 변화를 제안합니다.
        시뮬레이션은 동종 산업 데이터를 바탕으로 한 추정입니다.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {SUGGESTIONS.map((s) => (
          <Card key={s.metric}>
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
              <Badge variant="accent">{s.impact}</Badge>
            </CardHeader>
            <CardBody>
              <div className="mb-2 flex items-center gap-2 text-xs text-muted">
                <Badge variant="outline">{s.metric}</Badge>
                <span>{s.pillar}</span>
              </div>
              <p className="text-sm text-muted">{s.desc}</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
