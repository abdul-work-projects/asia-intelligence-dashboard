"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui";
import { useAuthStore, useDataStore } from "@/lib/store";
import { Building2, Bell, FileText, ArrowRight } from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { entities, alerts, fieldNotes } = useDataStore();

  useEffect(() => {
    if (user?.role !== "Admin") {
      router.push("/");
    }
  }, [user, router]);

  if (user?.role !== "Admin") {
    return null;
  }

  const adminSections = [
    {
      title: "Entities",
      description: "Add, edit, or remove entities from the portfolio",
      icon: Building2,
      href: "/admin/entities",
      count: entities.length,
      color: "blue",
    },
    {
      title: "Alerts",
      description: "Manage intelligence alerts and notifications",
      icon: Bell,
      href: "/admin/alerts",
      count: alerts.length,
      color: "orange",
    },
    {
      title: "Field Notes",
      description: "Create and edit field notes and articles",
      icon: FileText,
      href: "/admin/field-notes",
      count: fieldNotes.length,
      color: "green",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Tools</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage entities, alerts, and content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {adminSections.map((section) => (
            <Link key={section.title} href={section.href}>
              <Card hoverable className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                        section.color === "blue"
                          ? "bg-blue-100"
                          : section.color === "orange"
                          ? "bg-orange-100"
                          : "bg-green-100"
                      }`}
                    >
                      <section.icon
                        className={`h-6 w-6 ${
                          section.color === "blue"
                            ? "text-blue-600"
                            : section.color === "orange"
                            ? "text-orange-600"
                            : "text-green-600"
                        }`}
                      />
                    </div>
                    <span className="text-2xl font-bold text-gray-900">
                      {section.count}
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1">
                    {section.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {section.description}
                  </p>

                  <div className="flex items-center text-sm font-medium text-blue-600">
                    Manage
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
