"use client";

import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Button,
} from "@/components/ui";
import { useDataStore, useUIStore, useWatchlistStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { Search, Star, Filter } from "lucide-react";
import { AlertSeverity } from "@/types";

export default function AlertsPage() {
  const { alerts } = useDataStore();
  const { openAlertDrawer } = useUIStore();
  const { isAlertWatched, toggleAlertWatch, watchedAlerts } = useWatchlistStore();

  const [search, setSearch] = useState("");
  const [filterSeverity, setFilterSeverity] = useState<AlertSeverity | "">("");
  const [filterCountry, setFilterCountry] = useState("");
  const [showWatchedOnly, setShowWatchedOnly] = useState(false);

  const uniqueCountries = useMemo(
    () => [...new Set(alerts.map((a) => a.country))].sort(),
    [alerts]
  );

  const filteredAlerts = useMemo(() => {
    let result = [...alerts];

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(searchLower) ||
          a.summary.toLowerCase().includes(searchLower)
      );
    }
    if (filterSeverity) {
      result = result.filter((a) => a.severity === filterSeverity);
    }
    if (filterCountry) {
      result = result.filter((a) => a.country === filterCountry);
    }
    if (showWatchedOnly) {
      result = result.filter((a) => watchedAlerts.includes(a.id));
    }

    // Sort by date descending
    result.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return result;
  }, [alerts, search, filterSeverity, filterCountry, showWatchedOnly, watchedAlerts]);

  const severityCounts = useMemo(() => {
    return {
      Critical: alerts.filter((a) => a.severity === "Critical").length,
      High: alerts.filter((a) => a.severity === "High").length,
      Medium: alerts.filter((a) => a.severity === "Medium").length,
      Low: alerts.filter((a) => a.severity === "Low").length,
    };
  }, [alerts]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Alerts & Watchlists
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Monitor and track intelligence alerts across the region
          </p>
        </div>

        {/* Severity Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card
            className={`p-4 cursor-pointer transition-colors ${
              filterSeverity === "Critical"
                ? "ring-2 ring-red-500"
                : "hover:bg-gray-50"
            }`}
            onClick={() =>
              setFilterSeverity(filterSeverity === "Critical" ? "" : "Critical")
            }
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Critical</p>
                <p className="text-2xl font-bold text-red-600">
                  {severityCounts.Critical}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
              </div>
            </div>
          </Card>
          <Card
            className={`p-4 cursor-pointer transition-colors ${
              filterSeverity === "High"
                ? "ring-2 ring-orange-500"
                : "hover:bg-gray-50"
            }`}
            onClick={() =>
              setFilterSeverity(filterSeverity === "High" ? "" : "High")
            }
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">High</p>
                <p className="text-2xl font-bold text-orange-600">
                  {severityCounts.High}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-orange-500"></div>
              </div>
            </div>
          </Card>
          <Card
            className={`p-4 cursor-pointer transition-colors ${
              filterSeverity === "Medium"
                ? "ring-2 ring-yellow-500"
                : "hover:bg-gray-50"
            }`}
            onClick={() =>
              setFilterSeverity(filterSeverity === "Medium" ? "" : "Medium")
            }
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Medium</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {severityCounts.Medium}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
              </div>
            </div>
          </Card>
          <Card
            className={`p-4 cursor-pointer transition-colors ${
              filterSeverity === "Low"
                ? "ring-2 ring-green-500"
                : "hover:bg-gray-50"
            }`}
            onClick={() =>
              setFilterSeverity(filterSeverity === "Low" ? "" : "Low")
            }
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Low</p>
                <p className="text-2xl font-bold text-green-600">
                  {severityCounts.Low}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4">
              <CardTitle>Alert Feed</CardTitle>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search alerts..."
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
                  <Button
                    variant={showWatchedOnly ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setShowWatchedOnly(!showWatchedOnly)}
                  >
                    <Star
                      className={`h-4 w-4 sm:mr-1 ${
                        showWatchedOnly ? "fill-white" : ""
                      }`}
                    />
                    <span className="hidden sm:inline">Watchlist</span>
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {filteredAlerts.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  No alerts match your filters
                </div>
              ) : (
                filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => openAlertDrawer(alert.id)}
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleAlertWatch(alert.id);
                        }}
                        className="p-1 hover:bg-gray-100 rounded mt-1"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            isAlertWatched(alert.id)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-medium text-gray-900">
                              {alert.title}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                              {alert.summary}
                            </p>
                          </div>
                          <Badge
                            variant="severity"
                            severity={alert.severity}
                            className="flex-shrink-0"
                          >
                            {alert.severity}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                          <span>{alert.country}</span>
                          <span>•</span>
                          <span>{formatDate(alert.date)}</span>
                          {alert.tags && alert.tags.length > 0 && (
                            <>
                              <span>•</span>
                              <div className="flex gap-1">
                                {alert.tags.slice(0, 2).map((tag) => (
                                  <Badge key={tag} variant="outline">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
