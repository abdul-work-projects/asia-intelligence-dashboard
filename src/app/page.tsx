"use client";

import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  RiskScoreBadge,
  Button,
  MiniSparkline,
  RiskRadarChart,
  RiskTrendLineChart,
  DonutChart,
  HorizontalBarChart,
  AlertVelocityChart,
} from "@/components/ui";
import { useDataStore, useUIStore, useWatchlistStore } from "@/lib/store";
import {
  riskPillars,
  countryPillarRisks,
  monthlyRiskTrends,
  alertsByPillar,
  alertVelocity,
  topRiskMovers,
  forwardSignals,
} from "@/data";
import { formatDate } from "@/lib/utils";
import {
  Search,
  Star,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Shield,
  Users,
  Landmark,
  Scale,
} from "lucide-react";

type SortField = "name" | "country" | "type" | "score" | "lastUpdated";
type SortDirection = "asc" | "desc";

// Pillar icons mapping
const PILLAR_ICONS = {
  regulatory: Scale,
  labor: Users,
  political: Landmark,
  sanctions: Shield,
};

const PILLAR_COLORS = {
  regulatory: "#8b5cf6",
  labor: "#f59e0b",
  political: "#ef4444",
  sanctions: "#6366f1",
};

export default function HomePage() {
  const { entities, countries } = useDataStore();
  const { openEntityDrawer, openCountryDrawer } = useUIStore();
  const { isEntityWatched, toggleEntityWatch } = useWatchlistStore();

  const [search, setSearch] = useState("");
  const [filterCountry, setFilterCountry] = useState("");
  const [filterType, setFilterType] = useState("");
  const [sortField, setSortField] = useState<SortField>("score");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const uniqueCountries = useMemo(
    () => [...new Set(entities.map((e) => e.country))].sort(),
    [entities]
  );

  const filteredEntities = useMemo(() => {
    let result = [...entities];

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(searchLower) ||
          e.country.toLowerCase().includes(searchLower)
      );
    }
    if (filterCountry) {
      result = result.filter((e) => e.country === filterCountry);
    }
    if (filterType) {
      result = result.filter((e) => e.type === filterType);
    }

    result.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === "string" && typeof bVal === "string") {
        const comparison = aVal.toLowerCase().localeCompare(bVal.toLowerCase());
        return sortDirection === "asc" ? comparison : -comparison;
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });

    return result;
  }, [entities, search, filterCountry, filterType, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? (
      <ChevronUp className="h-4 w-4" />
    ) : (
      <ChevronDown className="h-4 w-4" />
    );
  };

  // Prepare radar chart data
  const radarData = riskPillars.map((p) => ({
    pillar: p.name,
    score: p.score,
    fullMark: 100,
  }));

  // Prepare donut chart data for alerts
  const alertDonutData = alertsByPillar.map((a) => ({
    name: a.name,
    value: a.count,
    color: PILLAR_COLORS[a.pillar],
  }));

  // Prepare horizontal bar data for countries
  const countryBarData = countryPillarRisks
    .sort((a, b) => b.overall - a.overall)
    .slice(0, 6)
    .map((c) => ({
      name: c.countryName,
      value: c.overall,
    }));

  // Calculate totals
  const totalAlerts = alertsByPillar.reduce((sum, a) => sum + a.count, 0);
  const criticalAlerts = alertsByPillar.reduce((sum, a) => sum + a.critical, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Intelligence Console
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Regulatory, Labor, Political & Sanctions Risk Across Asia
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Last updated:</span>
            <span className="font-medium text-gray-700">
              {formatDate(new Date().toISOString())}
            </span>
          </div>
        </div>

        {/* 4-Pillar Risk Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {riskPillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const change = pillar.score - pillar.previousScore;
            const isUp = change > 0;

            return (
              <Card key={pillar.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${PILLAR_COLORS[pillar.id]}15` }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: PILLAR_COLORS[pillar.id] }}
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    {isUp ? (
                      <TrendingUp className="h-4 w-4 text-red-500" />
                    ) : change < 0 ? (
                      <TrendingDown className="h-4 w-4 text-green-500" />
                    ) : (
                      <Minus className="h-4 w-4 text-gray-400" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        isUp
                          ? "text-red-600"
                          : change < 0
                          ? "text-green-600"
                          : "text-gray-500"
                      }`}
                    >
                      {isUp ? "+" : ""}
                      {change}
                    </span>
                  </div>
                </div>
                <div className="mb-1">
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    {pillar.name}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <span
                    className="text-2xl sm:text-3xl font-bold"
                    style={{ color: PILLAR_COLORS[pillar.id] }}
                  >
                    {pillar.score}
                  </span>
                  <div className="text-right">
                    <span className="text-xs text-gray-500">
                      {pillar.alertCount} alerts
                    </span>
                  </div>
                </div>
                <div className="mt-3 h-10">
                  <MiniSparkline
                    data={pillar.trend}
                    height={40}
                    color={PILLAR_COLORS[pillar.id]}
                  />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Charts Row 1: Radar + Trend Line */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Regional Risk Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <RiskRadarChart data={radarData} height={280} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">6-Month Risk Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <RiskTrendLineChart data={monthlyRiskTrends} height={280} />
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2: Country Comparison + Alert Distribution + Velocity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Country Risk Ranking</CardTitle>
            </CardHeader>
            <CardContent>
              <HorizontalBarChart data={countryBarData} height={220} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Alerts by Pillar</CardTitle>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-sm font-medium text-gray-700">
                    {totalAlerts} total
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="w-[120px] shrink-0">
                  <DonutChart
                    data={alertDonutData}
                    height={120}
                    innerRadius={35}
                    outerRadius={55}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  {alertsByPillar.map((a) => (
                    <div
                      key={a.pillar}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: PILLAR_COLORS[a.pillar] }}
                        />
                        <span className="text-gray-600">{a.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{a.count}</span>
                        {a.critical > 0 && (
                          <Badge variant="severity" severity="Critical">
                            {a.critical}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Alert Velocity</CardTitle>
                <span className="text-xs text-gray-500">Last 8 weeks</span>
              </div>
            </CardHeader>
            <CardContent>
              <AlertVelocityChart data={alertVelocity} height={100} />
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-xs text-gray-500 mb-2">Top Movers</div>
                <div className="space-y-2">
                  {topRiskMovers.slice(0, 3).map((mover, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-700 truncate flex-1">
                        {mover.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <RiskScoreBadge score={mover.score} size="sm" />
                        <span
                          className={`text-xs font-medium ${
                            mover.change > 0 ? "text-red-600" : "text-green-600"
                          }`}
                        >
                          {mover.change > 0 ? "+" : ""}
                          {mover.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Country × Pillar Heatmap */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">
                Country × Risk Pillar Matrix
              </CardTitle>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-green-500"></div>
                  <span>Low</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-yellow-500"></div>
                  <span>Medium</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-orange-500"></div>
                  <span>High</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-red-500"></div>
                  <span>Critical</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 px-3 text-xs font-semibold text-gray-600">
                    Country
                  </th>
                  <th className="text-center py-2 px-3 text-xs font-semibold text-gray-600">
                    Regulatory
                  </th>
                  <th className="text-center py-2 px-3 text-xs font-semibold text-gray-600">
                    Labor
                  </th>
                  <th className="text-center py-2 px-3 text-xs font-semibold text-gray-600">
                    Political
                  </th>
                  <th className="text-center py-2 px-3 text-xs font-semibold text-gray-600">
                    Sanctions
                  </th>
                  <th className="text-center py-2 px-3 text-xs font-semibold text-gray-600">
                    Overall
                  </th>
                </tr>
              </thead>
              <tbody>
                {countryPillarRisks.map((country) => {
                  const getHeatColor = (score: number) => {
                    if (score >= 70) return "bg-red-500 text-white";
                    if (score >= 50) return "bg-orange-400 text-white";
                    if (score >= 30) return "bg-yellow-400 text-gray-900";
                    return "bg-green-400 text-white";
                  };

                  return (
                    <tr
                      key={country.countryCode}
                      className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                      onClick={() => openCountryDrawer(country.countryCode)}
                    >
                      <td className="py-2 px-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{country.flag}</span>
                          <span className="text-sm font-medium text-gray-900">
                            {country.countryName}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span
                          className={`inline-block w-10 py-1 rounded text-xs font-medium ${getHeatColor(
                            country.regulatory
                          )}`}
                        >
                          {country.regulatory}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span
                          className={`inline-block w-10 py-1 rounded text-xs font-medium ${getHeatColor(
                            country.labor
                          )}`}
                        >
                          {country.labor}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span
                          className={`inline-block w-10 py-1 rounded text-xs font-medium ${getHeatColor(
                            country.political
                          )}`}
                        >
                          {country.political}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span
                          className={`inline-block w-10 py-1 rounded text-xs font-medium ${getHeatColor(
                            country.sanctions
                          )}`}
                        >
                          {country.sanctions}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <RiskScoreBadge score={country.overall} size="sm" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Forward Signals */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Forward Signals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {forwardSignals.map((signal) => (
                <div
                  key={signal.id}
                  className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
                >
                  <div className="mt-0.5">
                    {signal.direction === "Up" && (
                      <div className="p-1.5 rounded-full bg-red-100">
                        <TrendingUp className="h-4 w-4 text-red-500" />
                      </div>
                    )}
                    {signal.direction === "Down" && (
                      <div className="p-1.5 rounded-full bg-green-100">
                        <TrendingDown className="h-4 w-4 text-green-500" />
                      </div>
                    )}
                    {signal.direction === "Flat" && (
                      <div className="p-1.5 rounded-full bg-gray-100">
                        <Minus className="h-4 w-4 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {signal.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                      {signal.description}
                    </p>
                  </div>
                  {signal.confidence && (
                    <span className="text-xs text-gray-400 font-medium">
                      {signal.confidence}%
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4">
              <CardTitle className="text-base">Portfolio Entities</CardTitle>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search entities..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-48 pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex gap-3">
                  <select
                    value={filterCountry}
                    onChange={(e) => setFilterCountry(e.target.value)}
                    className="flex-1 sm:flex-none text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Countries</option>
                    {uniqueCountries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="flex-1 sm:flex-none text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Types</option>
                    <option value="Company">Company</option>
                    <option value="Person">Person</option>
                    <option value="NGO">NGO</option>
                  </select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left w-8"></th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                      onClick={() => handleSort("name")}
                    >
                      <span className="flex items-center gap-1">
                        Entity Name <SortIcon field="name" />
                      </span>
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                      onClick={() => handleSort("country")}
                    >
                      <span className="flex items-center gap-1">
                        Country <SortIcon field="country" />
                      </span>
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                      onClick={() => handleSort("type")}
                    >
                      <span className="flex items-center gap-1">
                        Type <SortIcon field="type" />
                      </span>
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                      onClick={() => handleSort("score")}
                    >
                      <span className="flex items-center gap-1">
                        Risk Score <SortIcon field="score" />
                      </span>
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Badges
                    </th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                      onClick={() => handleSort("lastUpdated")}
                    >
                      <span className="flex items-center gap-1">
                        Last Updated <SortIcon field="lastUpdated" />
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredEntities.map((entity) => (
                    <tr
                      key={entity.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => openEntityDrawer(entity.id)}
                    >
                      <td
                        className="px-4 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => toggleEntityWatch(entity.id)}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              isEntityWatched(entity.id)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-gray-900">
                          {entity.name}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {entity.country}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {entity.type}
                      </td>
                      <td className="px-4 py-3">
                        <RiskScoreBadge score={entity.score} size="sm" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {entity.badges.slice(0, 2).map((badge) => (
                            <Badge key={badge} variant="outline">
                              {badge}
                            </Badge>
                          ))}
                          {entity.badges.length > 2 && (
                            <Badge variant="outline">
                              +{entity.badges.length - 2}
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {formatDate(entity.lastUpdated)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Country Overview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900">
              Country Overview
            </h2>
            <Button variant="ghost" size="sm">
              <span className="hidden sm:inline">View All</span>
              <ArrowUpRight className="h-4 w-4 sm:ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
            {countries.slice(0, 6).map((country) => (
              <Card
                key={country.code}
                hoverable
                onClick={() => openCountryDrawer(country.code)}
                className="p-4"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{country.flag}</span>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {country.name}
                    </p>
                    <RiskScoreBadge
                      score={country.riskScore}
                      size="sm"
                      showLabel={false}
                    />
                  </div>
                </div>
                <div className="h-12">
                  <MiniSparkline data={country.trend} height={40} />
                </div>
                <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                  {country.summary}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
