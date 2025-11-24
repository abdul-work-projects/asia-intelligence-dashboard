"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardContent,
  Button,
  Input,
  Textarea,
  Select,
  Badge,
} from "@/components/ui";
import { useAuthStore, useDataStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { Plus, Pencil, Trash2, ArrowLeft, X } from "lucide-react";
import { Alert, AlertSeverity } from "@/types";

export default function AdminAlertsPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { alerts, entities, addAlert, updateAlert, deleteAlert } =
    useDataStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAlert, setEditingAlert] = useState<Alert | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    severity: "Medium" as AlertSeverity,
    summary: "",
    entityId: "",
    country: "",
    tags: "",
  });

  useEffect(() => {
    if (user?.role !== "Admin") {
      router.push("/");
    }
  }, [user, router]);

  if (user?.role !== "Admin") {
    return null;
  }

  const resetForm = () => {
    setFormData({
      title: "",
      severity: "Medium",
      summary: "",
      entityId: "",
      country: "",
      tags: "",
    });
    setEditingAlert(null);
  };

  const openModal = (alert?: Alert) => {
    if (alert) {
      setEditingAlert(alert);
      setFormData({
        title: alert.title,
        severity: alert.severity,
        summary: alert.summary,
        entityId: alert.entityId || "",
        country: alert.country,
        tags: alert.tags?.join(", ") || "",
      });
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const alertData: Alert = {
      id: editingAlert?.id || `alt-${Date.now()}`,
      title: formData.title,
      severity: formData.severity,
      summary: formData.summary,
      entityId: formData.entityId || undefined,
      country: formData.country,
      date: new Date().toISOString().split("T")[0],
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    if (editingAlert) {
      updateAlert(editingAlert.id, alertData);
    } else {
      addAlert(alertData);
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this alert?")) {
      deleteAlert(id);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-500" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Manage Alerts
              </h1>
              <p className="text-sm text-gray-500">
                Add, edit, or remove alerts
              </p>
            </div>
          </div>
          <Button onClick={() => openModal()}>
            <Plus className="h-4 w-4 mr-2" />
            Add Alert
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Severity
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Country
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Date
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {alerts.map((alert) => (
                    <tr key={alert.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <span className="font-medium text-gray-900 line-clamp-1">
                          {alert.title}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="severity" severity={alert.severity}>
                          {alert.severity}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {alert.country}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {formatDate(alert.date)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openModal(alert)}
                            className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(alert.id)}
                            className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  {editingAlert ? "Edit Alert" : "Add New Alert"}
                </h2>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <Input
                  label="Title *"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Severity *"
                    value={formData.severity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        severity: e.target.value as AlertSeverity,
                      })
                    }
                    options={[
                      { value: "Low", label: "Low" },
                      { value: "Medium", label: "Medium" },
                      { value: "High", label: "High" },
                      { value: "Critical", label: "Critical" },
                    ]}
                  />

                  <Input
                    label="Country *"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    required
                  />
                </div>

                <Select
                  label="Linked Entity (optional)"
                  value={formData.entityId}
                  onChange={(e) =>
                    setFormData({ ...formData, entityId: e.target.value })
                  }
                  options={[
                    { value: "", label: "None" },
                    ...entities.map((e) => ({ value: e.id, label: e.name })),
                  ]}
                />

                <Textarea
                  label="Summary *"
                  value={formData.summary}
                  onChange={(e) =>
                    setFormData({ ...formData, summary: e.target.value })
                  }
                  rows={4}
                  required
                />

                <Input
                  label="Tags (comma-separated)"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  placeholder="Technology, Sanctions, Trade"
                />

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <Button type="button" variant="outline" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingAlert ? "Save Changes" : "Add Alert"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
