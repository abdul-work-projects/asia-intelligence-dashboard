"use client";

import { Drawer } from "@/components/ui/Drawer";
import { Badge, RiskScoreBadge } from "@/components/ui/Badge";
import { MiniSparkline } from "@/components/ui/Chart";
import { useDataStore, useUIStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";

export function CountryDrawer() {
  const {
    isCountryDrawerOpen,
    selectedCountryCode,
    closeCountryDrawer,
    openAlertDrawer,
  } = useUIStore();
  const { getCountry, getAlert, alerts } = useDataStore();

  const country = selectedCountryCode ? getCountry(selectedCountryCode) : null;

  if (!country) return null;

  const relatedAlerts = alerts
    .filter((a) => a.country === country.name)
    .slice(0, 5);

  return (
    <Drawer isOpen={isCountryDrawerOpen} onClose={closeCountryDrawer} width="xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{country.flag}</span>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {country.name}
            </h2>
            <p className="text-sm text-gray-500">{country.code}</p>
          </div>
        </div>
        <RiskScoreBadge score={country.riskScore} size="lg" />
      </div>

      {/* Summary */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">
          Risk Summary
        </h3>
        <p className="text-sm text-gray-600">{country.summary}</p>
      </div>

      {/* Trend Chart */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">
          12-Month Risk Trend
        </h3>
        <div className="h-24 bg-gray-50 rounded-lg p-3">
          <MiniSparkline data={country.trend} height={60} />
        </div>
      </div>

      {/* Narrative */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">
          State of Play
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {country.narrative}
        </p>
      </div>

      {/* Recent Alerts */}
      {relatedAlerts.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            Recent Alerts
          </h3>
          <div className="space-y-2">
            {relatedAlerts.map((alert) => (
              <button
                key={alert.id}
                onClick={() => {
                  closeCountryDrawer();
                  setTimeout(() => openAlertDrawer(alert.id), 150);
                }}
                className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium text-gray-900">
                    {alert.title}
                  </span>
                  <Badge
                    variant="severity"
                    severity={alert.severity}
                    className="flex-shrink-0"
                  >
                    {alert.severity}
                  </Badge>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">
                  {formatDate(alert.date)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </Drawer>
  );
}
