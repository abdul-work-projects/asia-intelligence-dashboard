"use client";

import { Star, Building2, Globe, Calendar } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useDataStore, useUIStore, useWatchlistStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";

export function AlertDrawer() {
  const {
    isAlertDrawerOpen,
    selectedAlertId,
    closeAlertDrawer,
    openEntityDrawer,
    openCountryDrawer,
  } = useUIStore();
  const { getAlert, getEntity, countries } = useDataStore();
  const { isAlertWatched, toggleAlertWatch } = useWatchlistStore();

  const alert = selectedAlertId ? getAlert(selectedAlertId) : null;
  const isWatched = alert ? isAlertWatched(alert.id) : false;

  if (!alert) return null;

  const linkedEntity = alert.entityId ? getEntity(alert.entityId) : null;
  const linkedCountry = countries.find((c) => c.name === alert.country);

  return (
    <Drawer isOpen={isAlertDrawerOpen} onClose={closeAlertDrawer} width="xl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h2 className="text-xl font-semibold text-gray-900">{alert.title}</h2>
          <button
            onClick={() => toggleAlertWatch(alert.id)}
            className="p-1 hover:bg-gray-100 rounded flex-shrink-0"
          >
            <Star
              className={`h-5 w-5 ${
                isWatched ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
              }`}
            />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="severity" severity={alert.severity}>
            {alert.severity}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            {formatDate(alert.date)}
          </div>
        </div>
      </div>

      {/* Tags */}
      {alert.tags && alert.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {alert.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Summary */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">Summary</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{alert.summary}</p>
      </div>

      {/* Linked Entity */}
      {linkedEntity && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            Linked Entity
          </h3>
          <button
            onClick={() => {
              closeAlertDrawer();
              setTimeout(() => openEntityDrawer(linkedEntity.id), 150);
            }}
            className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <span className="text-sm font-medium text-gray-900 block">
                  {linkedEntity.name}
                </span>
                <span className="text-xs text-gray-500">
                  {linkedEntity.type} • {linkedEntity.country}
                </span>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Linked Country */}
      {linkedCountry && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            Linked Country
          </h3>
          <button
            onClick={() => {
              closeAlertDrawer();
              setTimeout(() => openCountryDrawer(linkedCountry.code), 150);
            }}
            className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center text-xl">
                {linkedCountry.flag}
              </div>
              <div>
                <span className="text-sm font-medium text-gray-900 block">
                  {linkedCountry.name}
                </span>
                <span className="text-xs text-gray-500">
                  Risk Score: {linkedCountry.riskScore}
                </span>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="pt-4 border-t border-gray-200 flex gap-3">
        <Button variant="outline" className="flex-1">
          Share Alert
        </Button>
        <Button variant="primary" className="flex-1">
          Add to Report
        </Button>
      </div>
    </Drawer>
  );
}
