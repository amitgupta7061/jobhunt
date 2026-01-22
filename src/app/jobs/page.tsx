"use client";

import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Briefcase,
  Filter,
  X,
  Loader2,
  RefreshCw,
} from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string | null;
  description: string | null;
  url: string;
  source: string;
  logo: string | null;
  skills: string[];
  postedAt: string;
}

const jobTypes = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];
const sources = ["internshala", "indeed"];

// Source emoji mapping
const sourceEmoji: Record<string, string> = {
  internshala: "🎓",
  indeed: "💼",
  linkedin: "🔗",
  naukri: "📋",
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Filters
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchJobs = async () => {
    setIsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (selectedTypes.length) params.set("type", selectedTypes.join(","));
      if (selectedSources.length) params.set("source", selectedSources.join(","));
      if (location) params.set("location", location);
      params.set("page", page.toString());
      params.set("limit", "20");

      const res = await fetch(`/api/jobs?${params}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch jobs");
      }

      setJobs(data.jobs);
      setTotalPages(data.pagination.totalPages);
      setTotal(data.pagination.total);
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    }

    setIsLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, [page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleSource = (source: string) => {
    setSelectedSources((prev) =>
      prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedTypes([]);
    setSelectedSources([]);
    setLocation("");
    setPage(1);
  };

  const applyFilters = () => {
    setPage(1);
    fetchJobs();
    setShowFilters(false);
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            Find Your Dream <span className="gradient-text">Job</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            {total > 0 ? `${total} jobs from the last 24 hours` : "Discover opportunities from top companies"}
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search jobs, companies, skills..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-card border border-border focus:border-purple-500 outline-none"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full sm:w-48 pl-12 pr-4 py-3.5 rounded-xl bg-card border border-border focus:border-purple-500 outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3.5 rounded-xl bg-secondary border border-border hover:bg-accent transition-colors flex items-center gap-2"
            >
              <Filter className="w-5 h-5" />
              <span className="sm:hidden">Filters</span>
            </button>
          </div>
        </form>

        {/* Filters Panel */}
        {showFilters && (
          <div className="glass rounded-2xl p-6 mb-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Clear all
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Job Type */}
              <div>
                <label className="block text-sm font-medium mb-3">Job Type</label>
                <div className="flex flex-wrap gap-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleType(type)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        selectedTypes.includes(type)
                          ? "gradient-bg text-white"
                          : "bg-secondary hover:bg-accent"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Source */}
              <div>
                <label className="block text-sm font-medium mb-3">Source</label>
                <div className="flex flex-wrap gap-2">
                  {sources.map((source) => (
                    <button
                      key={source}
                      onClick={() => toggleSource(source)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors capitalize ${
                        selectedSources.includes(source)
                          ? "gradient-bg text-white"
                          : "bg-secondary hover:bg-accent"
                      }`}
                    >
                      {sourceEmoji[source]} {source}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={applyFilters}
                className="px-6 py-2.5 rounded-xl gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Active Filters */}
        {(selectedTypes.length > 0 || selectedSources.length > 0) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedTypes.map((type) => (
              <span
                key={type}
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm"
              >
                {type}
                <button onClick={() => toggleType(type)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedSources.map((source) => (
              <span
                key={source}
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-sm capitalize"
              >
                {source}
                <button onClick={() => toggleSource(source)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center">
            {error}
            <button
              onClick={fetchJobs}
              className="ml-4 underline hover:no-underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
          </div>
        )}

        {/* Jobs List */}
        {!isLoading && jobs.length === 0 && (
          <div className="text-center py-20">
            <Briefcase className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or check back later for new listings.
            </p>
            <button
              onClick={() => {
                clearFilters();
                fetchJobs();
              }}
              className="flex items-center gap-2 mx-auto px-4 py-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Clear filters & refresh
            </button>
          </div>
        )}

        {!isLoading && jobs.length > 0 && (
          <div className="space-y-4">
            {jobs.map((job) => (
              <a
                key={job.id}
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block glass rounded-2xl p-6 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center text-2xl flex-shrink-0">
                    {job.logo || sourceEmoji[job.source] || "💼"}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-purple-400 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-muted-foreground">{job.company}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {getTimeAgo(job.postedAt)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary text-xs">
                        {job.type}
                      </span>
                      {job.salary && (
                        <span className="text-sm text-green-400">{job.salary}</span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 text-xs capitalize">
                        {job.source}
                      </span>
                    </div>

                    {job.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.skills.slice(0, 4).map((skill, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-full bg-accent text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg bg-secondary hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg bg-secondary hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
