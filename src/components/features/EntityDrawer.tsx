"use client";

import { Star, AlertTriangle, ExternalLink } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Badge, RiskScoreBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useDataStore, useUIStore, useWatchlistStore } from "@/lib/store";
import { formatDate, getSeverityColor } from "@/lib/utils";

export function EntityDrawer() {
  const { isEntityDrawerOpen, selectedEntityId, closeEntityDrawer, openAlertDrawer } =
    useUIStore();
  const { getEntity, getAlert } = useDataStore();
  const { isEntityWatched, toggleEntityWatch } = useWatchlistStore();

  const entity = selectedEntityId ? getEntity(selectedEntityId) : null;
  const isWatched = entity ? isEntityWatched(entity.id) : false;

  if (!entity) return null;

  const relatedAlerts = entity.relatedAlerts
    .map((alertId) => getAlert(alertId))
    .filter(Boolean);

  return (
    <Drawer
      isOpen={isEntityDrawerOpen}
      onClose={closeEntityDrawer}
      width="xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-semibold text-gray-900">
              {entity.name}
            </h2>
            <button
              onClick={() => toggleEntityWatch(entity.id)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Star
                className={`h-5 w-5 ${
                  isWatched
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-400"
                }`}
              />
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>{entity.type}</span>
            <span>•</span>
            <span>{entity.country}</span>
          </div>
        </div>
        <RiskScoreBadge score={entity.score} size="lg" />
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {entity.badges.map((badge) => (
          <Badge key={badge} variant="outline">
            {badge}
          </Badge>
        ))}
      </div>

      {/* Narrative Summary */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">
          Narrative Summary
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {entity.narrative}
        </p>
      </div>

      {/* Key Drivers */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">
          Key Risk Drivers
        </h3>
        <ul className="space-y-2">
          {entity.drivers.map((driver, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">{driver}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Related Alerts */}
      {relatedAlerts.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            Related Alerts
          </h3>
          <div className="space-y-2">
            {relatedAlerts.map((alert) => (
              <button
                key={alert!.id}
                onClick={() => {
                  closeEntityDrawer();
                  setTimeout(() => openAlertDrawer(alert!.id), 150);
                }}
                className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium text-gray-900">
                    {alert!.title}
                  </span>
                  <Badge
                    variant="severity"
                    severity={alert!.severity}
                    className="flex-shrink-0"
                  >
                    {alert!.severity}
                  </Badge>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">
                  {formatDate(alert!.date)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Last updated: {formatDate(entity.lastUpdated)}</span>
          <Button variant="ghost" size="sm">
            <ExternalLink className="h-4 w-4 mr-1" />
            View Full Profile
          </Button>
        </div>
      </div>
    </Drawer>
  );
}
