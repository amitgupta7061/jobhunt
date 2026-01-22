"use client";

import { useState, useMemo } from "react";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  ChevronDown,
  Briefcase,
} from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { jobsData, locations, jobTypes, companies } from "@/data/jobs";

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Filter jobs based on search and filters
  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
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

      const matchesType = typeFilter === "" || job.type === typeFilter;

      const matchesCompany = companyFilter === "" || job.company === companyFilter;

      return matchesSearch && matchesLocation && matchesType && matchesCompany;
    });
  }, [searchQuery, locationFilter, typeFilter, companyFilter]);

  const clearFilters = () => {
    setSearchQuery("");
    setLocationFilter("");
    setTypeFilter("");
    setCompanyFilter("");
  };

  const hasActiveFilters =
    searchQuery || locationFilter || typeFilter || companyFilter;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Find Your Perfect <span className="gradient-text">Job</span>
          </h1>
          <p className="text-muted-foreground">
            Discover {jobsData.length}+ opportunities from top companies worldwide
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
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

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <Briefcase className="w-5 h-5 text-muted-foreground" />
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="bg-transparent outline-none text-foreground cursor-pointer"
                >
                  <option value="">All Types</option>
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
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
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="lg:hidden mt-4 pt-4 border-t border-border grid grid-cols-2 gap-4 animate-fade-in">
              <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <Briefcase className="w-5 h-5 text-muted-foreground" />
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground cursor-pointer text-sm"
                >
                  <option value="">All Types</option>
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
                <select
                  value={companyFilter}
                  onChange={(e) => setCompanyFilter(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground cursor-pointer text-sm"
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
                {filteredJobs.length}
              </span>{" "}
              jobs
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

        {/* Job Listings */}
        {filteredJobs.length > 0 ? (
          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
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
