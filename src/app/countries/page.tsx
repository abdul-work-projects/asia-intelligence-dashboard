"use client";

import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  RiskScoreBadge,
  MiniSparkline,
} from "@/components/ui";
import { useDataStore, useUIStore } from "@/lib/store";
import { Search } from "lucide-react";

export default function CountriesPage() {
  const { countries } = useDataStore();
  const { openCountryDrawer } = useUIStore();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "risk">("risk");

  const filteredCountries = useMemo(() => {
    let result = [...countries];

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(searchLower) ||
          c.code.toLowerCase().includes(searchLower)
      );
    }

    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return b.riskScore - a.riskScore;
    });

    return result;
  }, [countries, search, sortBy]);

  const riskCategories = useMemo(() => {
    return {
      critical: countries.filter((c) => c.riskScore >= 80).length,
      high: countries.filter((c) => c.riskScore >= 60 && c.riskScore < 80)
        .length,
      medium: countries.filter((c) => c.riskScore >= 40 && c.riskScore < 60)
        .length,
      low: countries.filter((c) => c.riskScore < 40).length,
    };
  }, [countries]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Countries</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Regional risk assessments and country profiles
          </p>
        </div>

        {/* Risk Distribution */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <Card className="p-4">
            <p className="text-sm text-gray-500">Critical Risk</p>
            <p className="text-2xl font-bold text-red-600">
              {riskCategories.critical}
            </p>
            <p className="text-xs text-gray-400">Score 80+</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-500">High Risk</p>
            <p className="text-2xl font-bold text-orange-600">
              {riskCategories.high}
            </p>
            <p className="text-xs text-gray-400">Score 60-79</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-500">Medium Risk</p>
            <p className="text-2xl font-bold text-yellow-600">
              {riskCategories.medium}
            </p>
            <p className="text-xs text-gray-400">Score 40-59</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-500">Low Risk</p>
            <p className="text-2xl font-bold text-green-600">
              {riskCategories.low}
            </p>
            <p className="text-xs text-gray-400">Score 0-39</p>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search countries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "name" | "risk")}
              className="flex-1 sm:flex-none text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500"
            >
              <option value="risk">Risk Score</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {/* Country Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredCountries.map((country) => (
            <Card
              key={country.code}
              hoverable
              onClick={() => openCountryDrawer(country.code)}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{country.flag}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {country.name}
                      </h3>
                      <p className="text-sm text-gray-500">{country.code}</p>
                    </div>
                  </div>
                  <RiskScoreBadge score={country.riskScore} />
                </div>

                <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                  {country.summary}
                </p>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-500 mb-2">12-Month Trend</p>
                  <div className="h-16">
                    <MiniSparkline data={country.trend} height={50} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
