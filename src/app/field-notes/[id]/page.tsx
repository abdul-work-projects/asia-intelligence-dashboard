"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { useDataStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar, User, Globe } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function FieldNoteDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { getFieldNote } = useDataStore();

  const note = getFieldNote(id);

  if (!note) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            Field Note Not Found
          </h1>
          <p className="text-gray-500 mb-4">
            The requested field note could not be found.
          </p>
          <Link href="/field-notes">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Field Notes
            </Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/field-notes"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Field Notes
        </Link>

        <Card>
          <CardContent className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                {note.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(note.date)}
                </div>
                {note.author && (
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {note.author}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  {note.country}
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-gray-200">
              {note.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Content */}
            <div className="prose prose-slate max-w-none">
              {note.content.split("\n\n").map((paragraph, index) => {
                // Check if it's a header
                if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                  return (
                    <h3
                      key={index}
                      className="text-lg font-semibold text-gray-900 mt-6 mb-3"
                    >
                      {paragraph.replace(/\*\*/g, "")}
                    </h3>
                  );
                }

                // Check if it's a list
                if (paragraph.startsWith("- ")) {
                  const items = paragraph.split("\n");
                  return (
                    <ul key={index} className="list-disc list-inside space-y-1">
                      {items.map((item, i) => (
                        <li key={i} className="text-gray-600">
                          {item.replace("- ", "")}
                        </li>
                      ))}
                    </ul>
                  );
                }

                // Check if it's a numbered list
                if (/^\d+\./.test(paragraph)) {
                  const items = paragraph.split("\n");
                  return (
                    <ol
                      key={index}
                      className="list-decimal list-inside space-y-1"
                    >
                      {items.map((item, i) => (
                        <li key={i} className="text-gray-600">
                          {item.replace(/^\d+\.\s*/, "")}
                        </li>
                      ))}
                    </ol>
                  );
                }

                // Regular paragraph
                return (
                  <p key={index} className="text-gray-600 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
