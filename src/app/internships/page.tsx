"use client";

import { useState, useMemo } from "react";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  Clock,
  DollarSign,
  GraduationCap,
} from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { internshipsData, locations, companies } from "@/data/jobs";

const durations = ["1-3 months", "3-6 months", "6+ months"];

export default function InternshipsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Filter internships based on search and filters
  const filteredInternships = useMemo(() => {
    return internshipsData.filter((job) => {
      const matchesSearch =
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesLocation =
        locationFilter === "" ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase()) ||
        (locationFilter === "Remote" && job.tags.includes("Remote"));

      const matchesCompany = companyFilter === "" || job.company === companyFilter;

      return matchesSearch && matchesLocation && matchesCompany;
    });
  }, [searchQuery, locationFilter, companyFilter]);

  const clearFilters = () => {
    setSearchQuery("");
    setLocationFilter("");
    setCompanyFilter("");
  };

  const hasActiveFilters = searchQuery || locationFilter || companyFilter;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg gradient-bg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">
              Find <span className="gradient-text">Internships</span>
            </h1>
          </div>
          <p className="text-muted-foreground">
            Kickstart your career with {internshipsData.length}+ internship
            opportunities
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold gradient-text">
              {internshipsData.length}
            </div>
            <div className="text-sm text-muted-foreground">Open Positions</div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold gradient-text">
              ${Math.round(internshipsData.reduce((acc, job) => acc + parseInt(job.salary.replace(/[^0-9]/g, "")), 0) / internshipsData.length / 1000)}k
            </div>
            <div className="text-sm text-muted-foreground">Avg. Stipend</div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold gradient-text">
              {new Set(internshipsData.map((j) => j.company)).size}
            </div>
            <div className="text-sm text-muted-foreground">Companies</div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-2xl font-bold gradient-text">24h</div>
            <div className="text-sm text-muted-foreground">Avg. Response</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search internships, companies, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1 hover:bg-secondary rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Location Filter */}
            <div className="lg:w-64 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground cursor-pointer"
              >
                <option value="">All Locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Company Filter (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 bg-background rounded-xl px-4 py-3">
              <select
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
                className="bg-transparent outline-none text-foreground cursor-pointer"
              >
                <option value="">All Companies</option>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Toggle Button (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-secondary hover:bg-accent transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-purple-500" />
              )}
            </button>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="lg:hidden mt-4 pt-4 border-t border-border animate-fade-in">
              <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <select
                  value={companyFilter}
                  onChange={(e) => setCompanyFilter(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground cursor-pointer"
                >
                  <option value="">All Companies</option>
                  {companies.map((company) => (
                    <option key={company} value={company}>
                      {company}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Active Filters & Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">
              Showing{" "}
              <span className="text-foreground font-medium">
                {filteredInternships.length}
              </span>{" "}
              internships
            </span>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
              Clear all filters
            </button>
          )}
        </div>

        {/* Internship Listings */}
        {filteredInternships.length > 0 ? (
          <div className="grid gap-6">
            {filteredInternships.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎓</div>
            <h3 className="text-xl font-semibold mb-2">No internships found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filters to find what you&apos;re looking
              for.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
