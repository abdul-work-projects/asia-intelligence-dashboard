"use client";

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  CartesianGrid,
} from "recharts";

interface MiniSparklineProps {
  data: number[];
  height?: number;
  color?: string;
}

export function MiniSparkline({
  data,
  height = 40,
  color = "#3b82f6",
}: MiniSparklineProps) {
  const chartData = data.map((value, index) => ({
    month: index + 1,
    value,
  }));

  // Determine color based on trend
  const lastValue = data[data.length - 1];
  const firstValue = data[0];
  const trendColor =
    lastValue > firstValue
      ? "#ef4444"
      : lastValue < firstValue
      ? "#22c55e"
      : "#6b7280";

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData}>
        <YAxis domain={["dataMin - 5", "dataMax + 5"]} hide />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow">
                  {payload[0].value}
                </div>
              );
            }
            return null;
          }}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={trendColor}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 3, fill: trendColor }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

interface RiskGaugeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function RiskGauge({ score, size = "md" }: RiskGaugeProps) {
  const getColor = (score: number) => {
    if (score >= 80) return "#ef4444";
    if (score >= 60) return "#f97316";
    if (score >= 40) return "#eab308";
    if (score >= 20) return "#3b82f6";
    return "#22c55e";
  };

  const sizeClasses = {
    sm: "h-16 w-16",
    md: "h-24 w-24",
    lg: "h-32 w-32",
  };

  const textClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div
      className={`${sizeClasses[size]} relative rounded-full flex items-center justify-center`}
      style={{
        background: `conic-gradient(${getColor(score)} ${
          score * 3.6
        }deg, #e5e7eb ${score * 3.6}deg)`,
      }}
    >
      <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
        <span
          className={`${textClasses[size]} font-bold`}
          style={{ color: getColor(score) }}
        >
          {score}
        </span>
      </div>
    </div>
  );
}

// Radar Chart for Risk Pillars
interface RiskRadarChartProps {
  data: {
    pillar: string;
    score: number;
    fullMark?: number;
  }[];
  height?: number;
}

export function RiskRadarChart({ data, height = 250 }: RiskRadarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis
          dataKey="pillar"
          tick={{ fill: "#6b7280", fontSize: 12 }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 100]}
          tick={{ fill: "#9ca3af", fontSize: 10 }}
        />
        <Radar
          name="Risk Score"
          dataKey="score"
          stroke="#3b82f6"
          fill="#3b82f6"
          fillOpacity={0.3}
          strokeWidth={2}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded shadow">
                  <div className="font-medium">{data.pillar}</div>
                  <div>Score: {data.score}</div>
                </div>
              );
            }
            return null;
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

// Area Chart for Risk Trends
interface RiskAreaChartProps {
  data: {
    month: string;
    regulatory: number;
    labor: number;
    political: number;
    sanctions: number;
  }[];
  height?: number;
}

const PILLAR_COLORS = {
  regulatory: "#8b5cf6",
  labor: "#f59e0b",
  political: "#ef4444",
  sanctions: "#6366f1",
};

export function RiskAreaChart({ data, height = 250 }: RiskAreaChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="month"
          tick={{ fill: "#6b7280", fontSize: 11 }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fill: "#6b7280", fontSize: 11 }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#1f2937",
            border: "none",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelStyle={{ color: "#fff", fontWeight: "bold" }}
          itemStyle={{ color: "#d1d5db" }}
        />
        <Legend
          wrapperStyle={{ fontSize: "11px" }}
          iconType="circle"
          iconSize={8}
        />
        <Area
          type="monotone"
          dataKey="political"
          name="Political"
          stackId="1"
          stroke={PILLAR_COLORS.political}
          fill={PILLAR_COLORS.political}
          fillOpacity={0.6}
        />
        <Area
          type="monotone"
          dataKey="regulatory"
          name="Regulatory"
          stackId="1"
          stroke={PILLAR_COLORS.regulatory}
          fill={PILLAR_COLORS.regulatory}
          fillOpacity={0.6}
        />
        <Area
          type="monotone"
          dataKey="labor"
          name="Labor"
          stackId="1"
          stroke={PILLAR_COLORS.labor}
          fill={PILLAR_COLORS.labor}
          fillOpacity={0.6}
        />
        <Area
          type="monotone"
          dataKey="sanctions"
          name="Sanctions"
          stackId="1"
          stroke={PILLAR_COLORS.sanctions}
          fill={PILLAR_COLORS.sanctions}
          fillOpacity={0.6}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Multi-line trend chart (non-stacked)
export function RiskTrendLineChart({ data, height = 250 }: RiskAreaChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="month"
          tick={{ fill: "#6b7280", fontSize: 11 }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fill: "#6b7280", fontSize: 11 }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#1f2937",
            border: "none",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelStyle={{ color: "#fff", fontWeight: "bold" }}
          itemStyle={{ color: "#d1d5db" }}
        />
        <Legend
          wrapperStyle={{ fontSize: "11px" }}
          iconType="circle"
          iconSize={8}
        />
        <Line
          type="monotone"
          dataKey="political"
          name="Political"
          stroke={PILLAR_COLORS.political}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="regulatory"
          name="Regulatory"
          stroke={PILLAR_COLORS.regulatory}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="labor"
          name="Labor"
          stroke={PILLAR_COLORS.labor}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="sanctions"
          name="Sanctions"
          stroke={PILLAR_COLORS.sanctions}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// Donut Chart for distribution
interface DonutChartProps {
  data: {
    name: string;
    value: number;
    color: string;
  }[];
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
}

export function DonutChart({
  data,
  height = 200,
  innerRadius = 50,
  outerRadius = 80,
}: DonutChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded shadow">
                  <div className="font-medium">{data.name}</div>
                  <div>{data.value} alerts</div>
                </div>
              );
            }
            return null;
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

// Horizontal Bar Chart for comparisons
interface HorizontalBarChartProps {
  data: {
    name: string;
    value: number;
    color?: string;
  }[];
  height?: number;
}

export function HorizontalBarChart({ data, height = 200 }: HorizontalBarChartProps) {
  const getColor = (value: number) => {
    if (value >= 80) return "#ef4444";
    if (value >= 60) return "#f97316";
    if (value >= 40) return "#eab308";
    if (value >= 20) return "#3b82f6";
    return "#22c55e";
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={{ fill: "#6b7280", fontSize: 11 }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: "#374151", fontSize: 12 }}
          axisLine={{ stroke: "#e5e7eb" }}
          width={55}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded shadow">
                  <div className="font-medium">{data.name}</div>
                  <div>Risk Score: {data.value}</div>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color || getColor(entry.value)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// Alert Velocity Bar Chart
interface AlertVelocityChartProps {
  data: {
    week: string;
    count: number;
  }[];
  height?: number;
}

export function AlertVelocityChart({ data, height = 120 }: AlertVelocityChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <XAxis
          dataKey="week"
          tick={{ fill: "#9ca3af", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow">
                  {payload[0].value} alerts
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.count === maxCount ? "#ef4444" : "#3b82f6"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
