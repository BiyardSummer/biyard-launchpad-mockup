# Biyard Launchpad

> STO/ICO 시장 진입 기업을 위한 트레져리 백킹 + 가치평가 인덱스 플랫폼 (mockup)

## 개요

Biyard Launchpad는 두 개의 제품이 하나의 사이클을 이루는 플랫폼입니다.

1. **Treasury-as-a-Service** — 기업이 매월 매출·마케팅비의 일부를 USDC로 트레져리에 자동 적립. 트레져리 잔고와 토큰 발행량을 연동해 토큰의 **이론적 플로어 가격**을 형성, 유저가 언제든 환매할 수 있는 신뢰 코어를 제공
2. **Launchpad Index** — 트레져리 백킹·온체인·오라클 데이터를 통합한 5-Pillar 가치평가 지표 (Treasury Backing 25% / Community Power 25% / Engagement 20% / Cash & Traction 15% / Market Readiness 15%)

→ 트레져리가 데이터를 만들고, 데이터가 인덱스를 만들고, 인덱스가 다음 기업을 트레져리로 끌어옵니다.

## 디렉토리 구조

```
.
├── docs/
│   └── PRD.md           # 기획 문서 (Product Requirements)
└── web/                 # Next.js 목업 사이트
    ├── src/app/         # 라우트 (App Router)
    ├── src/components/  # UI 컴포넌트
    └── src/lib/         # 데이터·유틸
```

## 목업 실행

```bash
cd web
npm install
npm run dev
# → http://localhost:3000
```

스택: Next.js 16 · Tailwind v4 · TypeScript · Recharts. 디자인은 블랙·화이트 + lime (`#CCFF00`) 키 컬러.

## 주요 화면

| 경로 | 설명 |
| --- | --- |
| `/` | 랜딩 — 3 페르소나 진입 + 메커니즘 |
| `/leaderboard` | 공개 인덱스 리더보드 |
| `/c/[id]` | 기업별 공개 인덱스 프로필 (Treasury Panel 포함) ⭐ |
| `/methodology` | 인덱스 산정 방법론 |
| `/issuer/dashboard` | 발행 기업 대시보드 |
| `/issuer/treasury` | 트레져리 관리 (적립률 슬라이더) |
| `/research` | 증권사·VC용 스크리너 |

## 샘플 데이터 (의도된 대조)

- **Uniswap (T2)** — 자생적 web3 데이터 풍부 (CP 92 / EG 88) · Launchpad 트레져리 미사용 (TB 30). "온체인만 풍부" 케이스
- **애월아빠들 (T3)** — 강한 현금흐름 (CT 82) · Launchpad 트레져리로 매출 5% + 마케팅비 10% 적립 중 (TB 78) · web3 데이터는 초기. "STO 후보" 케이스

모든 수치는 mockup용 예시값입니다.
