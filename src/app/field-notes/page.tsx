"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, Badge } from "@/components/ui";
import { useDataStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { Search, FileText, User, Calendar } from "lucide-react";

export default function FieldNotesPage() {
  const { fieldNotes } = useDataStore();

  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("");
  const [filterCountry, setFilterCountry] = useState("");

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    fieldNotes.forEach((note) => note.tags.forEach((tag) => tags.add(tag)));
    return [...tags].sort();
  }, [fieldNotes]);

  const allCountries = useMemo(
    () => [...new Set(fieldNotes.map((n) => n.country))].sort(),
    [fieldNotes]
  );

  const filteredNotes = useMemo(() => {
    let result = [...fieldNotes];

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(searchLower) ||
          n.excerpt.toLowerCase().includes(searchLower)
      );
    }
    if (filterTag) {
      result = result.filter((n) => n.tags.includes(filterTag));
    }
    if (filterCountry) {
      result = result.filter((n) => n.country === filterCountry);
    }

    result.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return result;
  }, [fieldNotes, search, filterTag, filterCountry]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Field Notes</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            In-depth analysis and on-the-ground reporting
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
          <div className="relative flex-1 sm:min-w-[200px] sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="flex-1 sm:flex-none text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Topics</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
            <select
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value)}
              className="flex-1 sm:flex-none text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Countries</option>
              {allCountries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredNotes.map((note) => (
            <Link key={note.id} href={`/field-notes/${note.id}`}>
              <Card hoverable className="h-full">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="h-4 w-4 text-blue-600" />
                    <span className="text-xs font-medium text-blue-600 uppercase">
                      Field Note
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {note.title}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {note.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {note.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(note.date)}
                    </div>
                    {note.author && (
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {note.author}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No field notes match your filters
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
