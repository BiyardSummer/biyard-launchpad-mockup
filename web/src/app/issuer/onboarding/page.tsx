import Link from "next/link";
import { Check } from "lucide-react";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";

const STEPS = [
  {
    n: "01",
    title: "기업 정보 입력",
    desc: "법인명, 산업, 지역, KYC 자료 등 기본 정보를 등록합니다.",
    done: true,
  },
  {
    n: "02",
    title: "토큰 연결 / 발행",
    desc: "이미 가진 토큰을 연결하거나, 우리의 포인트→토큰 전환 마법사로 새 토큰을 발행합니다.",
    done: true,
  },
  {
    n: "03",
    title: "트레져리 셋업",
    desc: "적립 룰 (매출 X% · 마케팅비 Y% · 고정 금액 · 조합)을 설정합니다.",
    done: true,
  },
  {
    n: "04",
    title: "오라클 연결",
    desc: "PG·ERP·GA 등 오프체인 데이터 소스를 연결합니다.",
    done: false,
  },
  {
    n: "05",
    title: "공개 프로필 활성화",
    desc: "리더보드와 공개 인덱스 프로필에 노출됩니다.",
    done: false,
  },
];

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-xs uppercase tracking-widest text-muted">
        Issuer Onboarding
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight">
        Biyard Launchpad에 인덱싱되기까지
      </h1>
      <p className="mt-4 text-muted">
        다섯 단계를 따라가면, 우리 기업의 web3 가치가 누구나 검증할 수 있는
        공개 인덱스 프로필로 발행됩니다.
      </p>

      <div className="mt-10 space-y-3">
        {STEPS.map((s) => (
          <Card key={s.n}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <span
                  className={
                    "grid h-8 w-8 place-items-center rounded-md text-xs font-bold " +
                    (s.done
                      ? "bg-accent text-accent-ink"
                      : "bg-foreground text-background")
                  }
                >
                  {s.done ? <Check className="h-4 w-4" /> : s.n}
                </span>
                <CardTitle className="text-base">{s.title}</CardTitle>
              </div>
              <Badge variant={s.done ? "accent" : "muted"}>
                {s.done ? "완료" : "대기"}
              </Badge>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-muted">{s.desc}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex justify-between">
        <Link
          href="/issuer/dashboard"
          className="text-sm text-muted hover:text-foreground"
        >
          ← Dashboard로
        </Link>
        <LinkButton href="/issuer/treasury" variant="primary">
          다음: 트레져리 설정
        </LinkButton>
      </div>
    </div>
  );
}
