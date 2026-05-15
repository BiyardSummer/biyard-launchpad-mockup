// Biyard Launchpad mock data
// All numbers are illustrative for the mockup, not real financials.

export type PillarKey = "TB" | "CP" | "EG" | "CT" | "MR";

export type Pillar = {
  key: PillarKey;
  label: string;
  short: string;
  weight: number; // 0..1
};

export const PILLARS: Pillar[] = [
  { key: "TB", label: "Treasury Backing", short: "트레져리 백킹", weight: 0.25 },
  { key: "CP", label: "Community Power", short: "커뮤니티 파워", weight: 0.25 },
  { key: "EG", label: "Engagement", short: "참여도", weight: 0.2 },
  { key: "CT", label: "Cash & Traction", short: "현금흐름·트랙션", weight: 0.15 },
  { key: "MR", label: "Market Readiness", short: "시장 준비도", weight: 0.15 },
];

export type SubMetric = {
  key: string;
  label: string;
  value: string; // formatted value
  score: number; // 0..100
  hint?: string;
};

export type TreasuryDeposit = {
  date: string; // YYYY-MM
  amount: number; // stablecoin (USDC) added
  source: "revenue" | "marketing" | "manual";
};

export type TreasuryWithdrawal = {
  date: string;
  amount: number;
  reason: string;
  preannouncedDays: number;
};

export type BalancePoint = {
  date: string; // YYYY-MM
  balance: number; // USDC
  tokenPrice: number; // market price
  floor: number; // derived floor
};

export type Company = {
  id: string;
  name: string;
  ticker: string;
  industry: string;
  region: string;
  short: string;
  logoChar: string; // simple monogram
  status: "INDEXED" | "VERIFIED" | "PENDING";
  ourClient: boolean; // uses our treasury service
  tokenChain: string;
  tokenContract: string;
  treasuryContract?: string;
  circulatingSupply: number;
  holders: number;
  marketPriceUSD: number;
  monthlyRevenueUSD: number;
  commitmentRule?: {
    revenuePct?: number;
    marketingPct?: number;
    fixedUSD?: number;
  };
  scores: Record<PillarKey, number>;
  subMetrics: Record<PillarKey, SubMetric[]>;
  treasury: {
    stablecoin: string;
    balanceHistory: BalancePoint[];
    deposits: TreasuryDeposit[];
    withdrawals: TreasuryWithdrawal[];
  };
  // Engagement / community time series (last 12 months)
  series: {
    holders: { date: string; value: number }[];
    mau: { date: string; value: number }[];
    revenue: { date: string; value: number }[];
  };
  description: string;
};

// helpers
function months(n: number): string[] {
  const out: string[] = [];
  const d = new Date();
  d.setDate(1);
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push(
      `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}`
    );
  }
  return out;
}

function growSeries(start: number, growth: number, n: number, noise = 0.05) {
  const ms = months(n);
  return ms.map((m, i) => {
    const trend = start * Math.pow(1 + growth, i);
    const wiggle = 1 + (Math.sin(i * 1.7) * noise) / 2;
    return { date: m, value: Math.round(trend * wiggle) };
  });
}

export function finalScore(scores: Record<PillarKey, number>): number {
  return PILLARS.reduce((acc, p) => acc + scores[p.key] * p.weight, 0);
}

// ----------------- Companies -----------------

const uniswap: Company = {
  id: "uniswap",
  name: "Uniswap",
  ticker: "UNI",
  industry: "DeFi / DEX",
  region: "Global",
  short: "온체인에서 자생적으로 형성된 커뮤니티의 표본 케이스",
  logoChar: "🦄",
  status: "INDEXED",
  ourClient: false,
  tokenChain: "Ethereum",
  tokenContract: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
  circulatingSupply: 627_000_000,
  holders: 365_000,
  marketPriceUSD: 8.42,
  monthlyRevenueUSD: 12_500_000, // 프로토콜 수수료 환산 (개념적)
  scores: { TB: 30, CP: 92, EG: 88, CT: 70, MR: 85 },
  subMetrics: {
    TB: [
      {
        key: "TB1",
        label: "백킹 비율",
        value: "14%",
        score: 28,
        hint: "DAO 트레져리의 스테이블 비중 추정. 우리 적립 룰 미적용.",
      },
      {
        key: "TB2",
        label: "트레져리 성장률 (월)",
        value: "+0.4%",
        score: 35,
      },
      {
        key: "TB3",
        label: "약속 준수율",
        value: "N/A",
        score: 30,
        hint: "공식 적립 룰 미설정 (외부 추정)",
      },
      { key: "TB4", label: "적립 일관성", value: "낮음", score: 20 },
      { key: "TB5", label: "인출 투명성", value: "공시 우수", score: 92 },
    ],
    CP: [
      { key: "CP1", label: "활성 홀더", value: "365K", score: 95 },
      { key: "CP2", label: "분포 평등성 (Gini⁻¹)", value: "0.72", score: 88 },
      { key: "CP3", label: "평균 홀딩 기간", value: "18.4M", score: 90 },
      { key: "CP4", label: "신규 홀더 유입률", value: "+1.8% / 월", score: 78 },
    ],
    EG: [
      { key: "EG1", label: "월간 활성 사용자", value: "230K", score: 90 },
      { key: "EG2", label: "D30 리텐션", value: "42%", score: 85 },
      { key: "EG3", label: "토큰 트랜잭션 빈도", value: "very high", score: 95 },
      { key: "EG4", label: "거버넌스 참여", value: "활발", score: 82 },
    ],
    CT: [
      { key: "CT1", label: "반복 수수료 수익", value: "$12.5M / 월", score: 78 },
      { key: "CT2", label: "수익 성장률 (YoY)", value: "+8%", score: 55 },
      { key: "CT3", label: "web2 트래픽", value: "N/A", score: 60 },
      { key: "CT4", label: "토큰 거래량 / 시총", value: "0.18", score: 80 },
    ],
    MR: [
      { key: "MR1", label: "거버넌스 투명성", value: "Top tier", score: 95 },
      { key: "MR2", label: "컨트랙트 감사", value: "다중 감사", score: 90 },
      { key: "MR3", label: "법적 준비도", value: "Foundation 등록", score: 75 },
      { key: "MR4", label: "토큰 이코노믹스 명확성", value: "공개", score: 82 },
    ],
  },
  treasury: {
    stablecoin: "USDC (실제 DAO 트레져리 추정치)",
    balanceHistory: months(12).map((m, i) => ({
      date: m,
      balance: 720_000_000 + i * 4_200_000,
      tokenPrice: 6 + i * 0.22 + Math.sin(i) * 0.4,
      floor: (720_000_000 + i * 4_200_000) / 627_000_000,
    })),
    deposits: months(12).map((m) => ({
      date: m,
      amount: 4_200_000 + Math.floor(Math.random() * 800_000),
      source: "revenue",
    })),
    withdrawals: [
      {
        date: months(12)[3],
        amount: 1_200_000,
        reason: "Grants program — Q1 grantees",
        preannouncedDays: 14,
      },
      {
        date: months(12)[8],
        amount: 2_500_000,
        reason: "Operating expense — Uniswap Labs",
        preannouncedDays: 10,
      },
    ],
  },
  series: {
    holders: growSeries(320_000, 0.012, 12),
    mau: growSeries(210_000, 0.008, 12),
    revenue: growSeries(11_000_000, 0.012, 12),
  },
  description:
    "Uniswap은 이더리움 기반 분산 거래소(DEX) 프로토콜이다. 우리 트레져리 서비스를 사용하지 않지만, 온체인 데이터만으로도 매우 두꺼운 커뮤니티·참여도가 관측되어 비교 케이스로 인덱싱했다.",
};

const aewol: Company = {
  id: "aewol-appadeul",
  name: "애월아빠들",
  ticker: "AWP",
  industry: "F&B · 라이프스타일 (제주)",
  region: "Korea",
  short: "강한 현금흐름과 충성 팬덤, web3 전환 초기 단계의 STO 후보",
  logoChar: "🐎",
  status: "INDEXED",
  ourClient: true,
  tokenChain: "Polygon",
  tokenContract: "0xA1bB...3eF (Launchpad)",
  treasuryContract: "0xTr3a...AwP",
  circulatingSupply: 8_000_000,
  holders: 7_840,
  marketPriceUSD: 0.062,
  monthlyRevenueUSD: 1_120_000, // 약 15억원
  commitmentRule: { revenuePct: 5, marketingPct: 10 },
  scores: { TB: 78, CP: 45, EG: 40, CT: 82, MR: 65 },
  subMetrics: {
    TB: [
      {
        key: "TB1",
        label: "백킹 비율",
        value: "68%",
        score: 75,
        hint: "Treasury $336K / 시가총액 $496K",
      },
      { key: "TB2", label: "트레져리 성장률 (월)", value: "+12.4%", score: 92 },
      {
        key: "TB3",
        label: "약속 준수율",
        value: "98%",
        score: 95,
        hint: "매출 5% + 마케팅비 10% 약속 대비",
      },
      { key: "TB4", label: "적립 일관성", value: "6/6 개월 적립", score: 90 },
      {
        key: "TB5",
        label: "인출 투명성",
        value: "사전 공지 100%",
        score: 88,
      },
    ],
    CP: [
      { key: "CP1", label: "활성 홀더", value: "7.8K", score: 55 },
      { key: "CP2", label: "분포 평등성", value: "0.58", score: 60 },
      { key: "CP3", label: "평균 홀딩 기간", value: "4.2M", score: 38 },
      { key: "CP4", label: "신규 홀더 유입률", value: "+18% / 월", score: 90 },
    ],
    EG: [
      { key: "EG1", label: "월간 활성 토큰 사용자", value: "3.2K", score: 42 },
      { key: "EG2", label: "D30 리텐션", value: "55%", score: 68 },
      {
        key: "EG3",
        label: "토큰 트랜잭션 빈도",
        value: "낮음·증가추세",
        score: 35,
      },
      {
        key: "EG4",
        label: "오프라인 매장 연동 사용률",
        value: "21%",
        score: 60,
      },
    ],
    CT: [
      {
        key: "CT1",
        label: "월 매출 (오라클)",
        value: "₩15.0억",
        score: 88,
        hint: "PG 데이터 오라클 연동",
      },
      { key: "CT2", label: "매출 성장률 (YoY)", value: "+34%", score: 90 },
      { key: "CT3", label: "오프라인 + 앱 MAU", value: "62K", score: 72 },
      { key: "CT4", label: "토큰 거래량 / 시총", value: "0.06", score: 50 },
    ],
    MR: [
      { key: "MR1", label: "거버넌스 투명성", value: "월간 공시", score: 70 },
      { key: "MR2", label: "컨트랙트 감사", value: "1차 감사 완료", score: 65 },
      { key: "MR3", label: "법적 준비도", value: "KYC/AML 완비", score: 75 },
      { key: "MR4", label: "토큰 이코노믹스", value: "락업 스케줄 공개", score: 60 },
    ],
  },
  treasury: {
    stablecoin: "USDC",
    balanceHistory: months(12).map((m, i) => {
      const launched = i >= 6; // 6개월 전 시작
      const deposits = launched ? (i - 5) * 56_000 : 0;
      const balance = deposits;
      return {
        date: m,
        balance,
        tokenPrice: launched ? 0.04 + (i - 6) * 0.0045 : 0,
        floor: 8_000_000 > 0 ? balance / 8_000_000 : 0,
      };
    }),
    deposits: months(12)
      .slice(6)
      .map((m, i) => ({
        date: m,
        amount: 56_000 + i * 3_500,
        source: i % 2 === 0 ? "revenue" : "marketing",
      })),
    withdrawals: [],
  },
  series: {
    holders: growSeries(1_200, 0.45, 12, 0.1),
    mau: growSeries(45_000, 0.04, 12),
    revenue: growSeries(820_000, 0.028, 12),
  },
  description:
    "제주를 기반으로 시작해 전국으로 확장 중인 F&B·라이프스타일 브랜드. 강한 오프라인 현금흐름과 두터운 팬덤을 보유했지만 기존 평가체계에서는 이러한 web3 잠재력이 측정되지 않았다. 우리 트레져리 서비스를 통해 매출의 5%와 마케팅비의 10%를 매월 USDC로 적립하며, 토큰의 신뢰 코어를 빠르게 쌓아가는 STO 후보 사례.",
};

// ----------- supporting companies (for leaderboard) -----------

const crater: Company = {
  id: "crater-games",
  name: "Crater Games",
  ticker: "CRT",
  industry: "Web3 Gaming",
  region: "SEA",
  short: "동남아 기반 인디 게임 길드, 토큰 게이팅 활발",
  logoChar: "🎮",
  status: "INDEXED",
  ourClient: true,
  tokenChain: "Arbitrum",
  tokenContract: "0xCRT...",
  treasuryContract: "0xTrCRT",
  circulatingSupply: 42_000_000,
  holders: 24_800,
  marketPriceUSD: 0.18,
  monthlyRevenueUSD: 420_000,
  commitmentRule: { revenuePct: 7 },
  scores: { TB: 62, CP: 70, EG: 84, CT: 55, MR: 50 },
  subMetrics: {
    TB: [{ key: "TB1", label: "백킹 비율", value: "44%", score: 58 }],
    CP: [{ key: "CP1", label: "활성 홀더", value: "24.8K", score: 72 }],
    EG: [{ key: "EG1", label: "월간 활성 토큰 사용자", value: "18.5K", score: 85 }],
    CT: [{ key: "CT1", label: "월 매출", value: "$420K", score: 55 }],
    MR: [{ key: "MR1", label: "거버넌스 투명성", value: "분기 공시", score: 55 }],
  },
  treasury: {
    stablecoin: "USDC",
    balanceHistory: months(12).map((m, i) => ({
      date: m,
      balance: 60_000 + i * 22_000,
      tokenPrice: 0.12 + i * 0.006,
      floor: (60_000 + i * 22_000) / 42_000_000,
    })),
    deposits: months(12).map((m) => ({
      date: m,
      amount: 22_000,
      source: "revenue",
    })),
    withdrawals: [],
  },
  series: {
    holders: growSeries(11_000, 0.075, 12),
    mau: growSeries(14_000, 0.025, 12),
    revenue: growSeries(360_000, 0.014, 12),
  },
  description: "동남아 인디 게임 길드. 토큰 게이팅 던전과 시즈널 패스 운영.",
};

const klan: Company = {
  id: "klan",
  name: "KLAN",
  ticker: "KLN",
  industry: "K-Pop 팬 플랫폼",
  region: "Korea",
  short: "K-팝 팬덤 활동을 토큰으로 보상하는 플랫폼",
  logoChar: "🎤",
  status: "INDEXED",
  ourClient: true,
  tokenChain: "Polygon",
  tokenContract: "0xKLN...",
  treasuryContract: "0xTrKLN",
  circulatingSupply: 60_000_000,
  holders: 89_000,
  marketPriceUSD: 0.045,
  monthlyRevenueUSD: 680_000,
  commitmentRule: { revenuePct: 4, marketingPct: 8 },
  scores: { TB: 70, CP: 82, EG: 76, CT: 64, MR: 58 },
  subMetrics: {
    TB: [{ key: "TB1", label: "백킹 비율", value: "55%", score: 70 }],
    CP: [{ key: "CP1", label: "활성 홀더", value: "89K", score: 88 }],
    EG: [{ key: "EG1", label: "월간 활성 토큰 사용자", value: "41K", score: 78 }],
    CT: [{ key: "CT1", label: "월 매출", value: "$680K", score: 68 }],
    MR: [{ key: "MR1", label: "거버넌스 투명성", value: "월간 공시", score: 60 }],
  },
  treasury: {
    stablecoin: "USDC",
    balanceHistory: months(12).map((m, i) => ({
      date: m,
      balance: 320_000 + i * 110_000,
      tokenPrice: 0.03 + i * 0.0015,
      floor: (320_000 + i * 110_000) / 60_000_000,
    })),
    deposits: months(12).map((m) => ({
      date: m,
      amount: 110_000,
      source: "revenue",
    })),
    withdrawals: [],
  },
  series: {
    holders: growSeries(48_000, 0.055, 12),
    mau: growSeries(28_000, 0.04, 12),
    revenue: growSeries(540_000, 0.02, 12),
  },
  description: "K-팝 팬덤 활동(스밍·콘서트·굿즈 구매)을 토큰으로 보상.",
};

const nomad: Company = {
  id: "nomad-eats",
  name: "Nomad Eats",
  ticker: "NMD",
  industry: "F&B 체인",
  region: "Korea",
  short: "수도권 30개 매장, 강한 매출이지만 web3 데이터는 초기",
  logoChar: "🍜",
  status: "PENDING",
  ourClient: true,
  tokenChain: "Polygon",
  tokenContract: "0xNMD...",
  treasuryContract: "0xTrNMD",
  circulatingSupply: 5_000_000,
  holders: 1_240,
  marketPriceUSD: 0.085,
  monthlyRevenueUSD: 2_300_000,
  commitmentRule: { revenuePct: 3 },
  scores: { TB: 58, CP: 28, EG: 22, CT: 85, MR: 48 },
  subMetrics: {
    TB: [{ key: "TB1", label: "백킹 비율", value: "40%", score: 55 }],
    CP: [{ key: "CP1", label: "활성 홀더", value: "1.2K", score: 28 }],
    EG: [{ key: "EG1", label: "월간 활성 토큰 사용자", value: "420", score: 20 }],
    CT: [{ key: "CT1", label: "월 매출", value: "$2.3M", score: 92 }],
    MR: [{ key: "MR1", label: "거버넌스 투명성", value: "준비중", score: 40 }],
  },
  treasury: {
    stablecoin: "USDC",
    balanceHistory: months(12).map((m, i) => ({
      date: m,
      balance: i >= 9 ? (i - 8) * 69_000 : 0,
      tokenPrice: 0.08,
      floor: i >= 9 ? ((i - 8) * 69_000) / 5_000_000 : 0,
    })),
    deposits: months(12)
      .slice(9)
      .map((m) => ({ date: m, amount: 69_000, source: "revenue" })),
    withdrawals: [],
  },
  series: {
    holders: growSeries(200, 0.18, 12, 0.2),
    mau: growSeries(280, 0.04, 12),
    revenue: growSeries(1_900_000, 0.018, 12),
  },
  description: "한식 라이트 다이닝 체인. 매출은 두텁지만 토큰 도입 초기 단계.",
};

const pixel: Company = {
  id: "pixel-publishing",
  name: "Pixel Publishing",
  ticker: "PXP",
  industry: "콘텐츠 / 웹툰",
  region: "Korea",
  short: "웹툰 IP 기반 콘텐츠 플랫폼, 인덱스 평균치 케이스",
  logoChar: "🖍",
  status: "INDEXED",
  ourClient: true,
  tokenChain: "Polygon",
  tokenContract: "0xPXP...",
  treasuryContract: "0xTrPXP",
  circulatingSupply: 22_000_000,
  holders: 13_300,
  marketPriceUSD: 0.075,
  monthlyRevenueUSD: 540_000,
  commitmentRule: { revenuePct: 6 },
  scores: { TB: 60, CP: 55, EG: 52, CT: 60, MR: 55 },
  subMetrics: {
    TB: [{ key: "TB1", label: "백킹 비율", value: "48%", score: 60 }],
    CP: [{ key: "CP1", label: "활성 홀더", value: "13.3K", score: 58 }],
    EG: [{ key: "EG1", label: "월간 활성 토큰 사용자", value: "5.1K", score: 50 }],
    CT: [{ key: "CT1", label: "월 매출", value: "$540K", score: 60 }],
    MR: [{ key: "MR1", label: "거버넌스 투명성", value: "분기 공시", score: 58 }],
  },
  treasury: {
    stablecoin: "USDC",
    balanceHistory: months(12).map((m, i) => ({
      date: m,
      balance: 80_000 + i * 32_000,
      tokenPrice: 0.06 + i * 0.0014,
      floor: (80_000 + i * 32_000) / 22_000_000,
    })),
    deposits: months(12).map((m) => ({
      date: m,
      amount: 32_000,
      source: "revenue",
    })),
    withdrawals: [],
  },
  series: {
    holders: growSeries(8_000, 0.05, 12),
    mau: growSeries(4_000, 0.025, 12),
    revenue: growSeries(440_000, 0.018, 12),
  },
  description: "웹툰 IP 기반 콘텐츠 플랫폼.",
};

export const COMPANIES: Company[] = [
  aewol,
  uniswap,
  klan,
  crater,
  pixel,
  nomad,
];

export function getCompany(id: string) {
  return COMPANIES.find((c) => c.id === id);
}

export type IndexRow = {
  id: string;
  name: string;
  ticker: string;
  industry: string;
  region: string;
  logoChar: string;
  finalScore: number;
  grade: string;
  backingRatio: number; // 0..1
  monthlyRevenueUSD: number;
  holders: number;
  ourClient: boolean;
  delta30d: number; // mock score delta
};

import { grade as gradeFn } from "./utils";

export function getIndexRows(): IndexRow[] {
  return COMPANIES.map((c) => {
    const fs = finalScore(c.scores);
    const tb1 = c.subMetrics.TB.find((m) => m.key === "TB1");
    const backingPct = tb1 ? parseFloat(tb1.value) || 0 : 0;
    return {
      id: c.id,
      name: c.name,
      ticker: c.ticker,
      industry: c.industry,
      region: c.region,
      logoChar: c.logoChar,
      finalScore: Math.round(fs * 10) / 10,
      grade: gradeFn(fs),
      backingRatio: backingPct / 100,
      monthlyRevenueUSD: c.monthlyRevenueUSD,
      holders: c.holders,
      ourClient: c.ourClient,
      delta30d:
        c.id === "aewol-appadeul"
          ? 4.2
          : c.id === "uniswap"
          ? 0.3
          : c.id === "klan"
          ? 1.8
          : c.id === "crater-games"
          ? 2.5
          : c.id === "nomad-eats"
          ? 5.6
          : 0.9,
    };
  }).sort((a, b) => b.finalScore - a.finalScore);
}
