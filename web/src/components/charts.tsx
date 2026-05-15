"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  RadialBar,
  RadialBarChart,
  PolarAngleAxis,
} from "recharts";

type Point = { date: string; value: number };
type Point2 = { date: string; tokenPrice: number; floor: number };

const ACCENT = "#ccff00";
const INK = "#0a0a0a";

export function MiniArea({ data, color = INK }: { data: Point[]; color?: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
        <defs>
          <linearGradient id={`g-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#g-${color})`}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function AreaLine({
  data,
  dataKey = "value",
  height = 220,
}: {
  data: { date: string; [k: string]: number | string }[];
  dataKey?: string;
  height?: number;
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 16, right: 16, left: 8, bottom: 8 }}>
          <defs>
            <linearGradient id="ink-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={INK} stopOpacity={0.18} />
              <stop offset="100%" stopColor={INK} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="0" vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={40}
            tick={{ fontSize: 11 }}
          />
          <Tooltip
            cursor={{ stroke: INK, strokeOpacity: 0.2 }}
            formatter={(v) =>
              typeof v === "number" ? v.toLocaleString() : String(v)
            }
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={INK}
            strokeWidth={2}
            fill="url(#ink-fill)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PriceFloorChart({
  data,
  height = 260,
}: {
  data: Point2[];
  height?: number;
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <AreaChart
          data={data}
          margin={{ top: 16, right: 16, left: 8, bottom: 8 }}
        >
          <defs>
            <linearGradient id="floor-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ACCENT} stopOpacity={0.6} />
              <stop offset="100%" stopColor={ACCENT} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="0" vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 11 }}
            tickFormatter={(v) => "$" + Number(v).toFixed(3)}
          />
          <Tooltip
            cursor={{ stroke: INK, strokeOpacity: 0.2 }}
            formatter={(v) => "$" + Number(v).toFixed(4)}
          />
          <Area
            type="monotone"
            dataKey="floor"
            name="플로어가 (treasury 기반)"
            stroke={ACCENT}
            strokeWidth={0}
            fill="url(#floor-fill)"
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="tokenPrice"
            name="시장 가격"
            stroke={INK}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DepositsBar({
  data,
  height = 220,
}: {
  data: { date: string; amount: number; source: string }[];
  height?: number;
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 16, right: 16, left: 8, bottom: 8 }}>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="0" vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 11 }}
            tickFormatter={(v) =>
              v >= 1000 ? "$" + (v / 1000).toFixed(0) + "K" : "$" + v
            }
          />
          <Tooltip
            cursor={{ fill: "rgba(0,0,0,0.04)" }}
            formatter={(v) => "$" + Number(v).toLocaleString()}
          />
          <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
            {data.map((d, i) => (
              <Cell
                key={i}
                fill={d.source === "marketing" ? INK : ACCENT}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ScoreGauge({
  score,
  size = 140,
}: {
  score: number;
  size?: number;
}) {
  const data = [{ name: "score", value: score, fill: ACCENT }];
  return (
    <div style={{ width: size, height: size }}>
      <ResponsiveContainer>
        <RadialBarChart
          innerRadius="70%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={90 - (score / 100) * 360}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: "#f4f4f5" }}
            dataKey="value"
            cornerRadius={8}
            isAnimationActive={false}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HoldersPie({
  data,
}: {
  data: { name: string; value: number }[];
}) {
  const COLORS = [INK, "#404040", "#737373", "#a3a3a3", "#d4d4d4"];
  return (
    <div style={{ width: "100%", height: 220 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
            dataKey="value"
            isAnimationActive={false}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v) => Number(v).toLocaleString() + " holders"}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LineSimple({
  data,
  height = 200,
}: {
  data: Point[];
  height?: number;
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 16, right: 16, left: 8, bottom: 8 }}>
          <CartesianGrid stroke="#e5e7eb" vertical={false} />
          <XAxis dataKey="date" tickLine={false} axisLine={false} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 11 }}
            tickFormatter={(v) => Number(v).toLocaleString()}
          />
          <Tooltip formatter={(v) => Number(v).toLocaleString()} />
          <Line
            type="monotone"
            dataKey="value"
            stroke={INK}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
