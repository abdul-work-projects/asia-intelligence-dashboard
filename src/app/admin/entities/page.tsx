"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
  Textarea,
  Select,
  Badge,
  RiskScoreBadge,
} from "@/components/ui";
import { useAuthStore, useDataStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { Plus, Pencil, Trash2, ArrowLeft, X } from "lucide-react";
import { Entity, EntityType } from "@/types";

export default function AdminEntitiesPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { entities, addEntity, updateEntity, deleteEntity } = useDataStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntity, setEditingEntity] = useState<Entity | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "Company" as EntityType,
    country: "",
    score: 50,
    badges: "",
    narrative: "",
    drivers: "",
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
      name: "",
      type: "Company",
      country: "",
      score: 50,
      badges: "",
      narrative: "",
      drivers: "",
    });
    setEditingEntity(null);
  };

  const openModal = (entity?: Entity) => {
    if (entity) {
      setEditingEntity(entity);
      setFormData({
        name: entity.name,
        type: entity.type,
        country: entity.country,
        score: entity.score,
        badges: entity.badges.join(", "),
        narrative: entity.narrative,
        drivers: entity.drivers.join("\n"),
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

    const entityData: Entity = {
      id: editingEntity?.id || `ent-${Date.now()}`,
      name: formData.name,
      type: formData.type,
      country: formData.country,
      score: formData.score,
      badges: formData.badges
        .split(",")
        .map((b) => b.trim())
        .filter(Boolean),
      narrative: formData.narrative,
      drivers: formData.drivers.split("\n").filter(Boolean),
      relatedAlerts: editingEntity?.relatedAlerts || [],
      lastUpdated: new Date().toISOString().split("T")[0],
    };

    if (editingEntity) {
      updateEntity(editingEntity.id, entityData);
    } else {
      addEntity(entityData);
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this entity?")) {
      deleteEntity(id);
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
                Manage Entities
              </h1>
              <p className="text-sm text-gray-500">
                Add, edit, or remove entities
              </p>
            </div>
          </div>
          <Button onClick={() => openModal()}>
            <Plus className="h-4 w-4 mr-2" />
            Add Entity
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Country
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Score
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                      Updated
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {entities.map((entity) => (
                    <tr key={entity.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {entity.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {entity.type}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {entity.country}
                      </td>
                      <td className="px-4 py-3">
                        <RiskScoreBadge
                          score={entity.score}
                          size="sm"
                          showLabel={false}
                        />
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {formatDate(entity.lastUpdated)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openModal(entity)}
                            className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(entity.id)}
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
                  {editingEntity ? "Edit Entity" : "Add New Entity"}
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
                  label="Name *"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Type *"
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        type: e.target.value as EntityType,
                      })
                    }
                    options={[
                      { value: "Company", label: "Company" },
                      { value: "Person", label: "Person" },
                      { value: "NGO", label: "NGO" },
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

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Risk Score (0-100) *
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formData.score}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          score: parseInt(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">0</span>
                      <RiskScoreBadge score={formData.score} size="sm" />
                      <span className="text-gray-500">100</span>
                    </div>
                  </div>

                  <Input
                    label="Badges (comma-separated)"
                    value={formData.badges}
                    onChange={(e) =>
                      setFormData({ ...formData, badges: e.target.value })
                    }
                    placeholder="Watchlist, High Profile"
                  />
                </div>

                <Textarea
                  label="Narrative Summary *"
                  value={formData.narrative}
                  onChange={(e) =>
                    setFormData({ ...formData, narrative: e.target.value })
                  }
                  rows={4}
                  required
                />

                <Textarea
                  label="Risk Drivers (one per line)"
                  value={formData.drivers}
                  onChange={(e) =>
                    setFormData({ ...formData, drivers: e.target.value })
                  }
                  rows={4}
                  placeholder="Regulatory scrutiny intensifying&#10;US investment restrictions under review"
                />

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <Button type="button" variant="outline" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingEntity ? "Save Changes" : "Add Entity"}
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
