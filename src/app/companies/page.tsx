"use client";

import { useState } from "react";
import {
  Building2,
  Search,
  MapPin,
  Users,
  Briefcase,
  ExternalLink,
  Star,
} from "lucide-react";
import Link from "next/link";

// Dummy companies data
const companiesData = [
  {
    id: 1,
    name: "Google",
    logo: "🔵",
    industry: "Technology",
    location: "Mountain View, CA",
    employees: "150,000+",
    openPositions: 120,
    rating: 4.5,
    description:
      "A multinational technology company specializing in Internet-related services and products.",
    featured: true,
  },
  {
    id: 2,
    name: "Meta",
    logo: "🔷",
    industry: "Social Media",
    location: "Menlo Park, CA",
    employees: "80,000+",
    openPositions: 85,
    rating: 4.2,
    description:
      "Building the future of social connection with VR, AR, and the metaverse.",
    featured: true,
  },
  {
    id: 3,
    name: "Amazon",
    logo: "🟠",
    industry: "E-commerce",
    location: "Seattle, WA",
    employees: "1,500,000+",
    openPositions: 200,
    rating: 4.0,
    description:
      "The world's largest online retailer and cloud computing provider.",
    featured: true,
  },
  {
    id: 4,
    name: "Microsoft",
    logo: "🟦",
    industry: "Technology",
    location: "Redmond, WA",
    employees: "220,000+",
    openPositions: 150,
    rating: 4.4,
    description:
      "Empowering every person and organization on the planet to achieve more.",
    featured: false,
  },
  {
    id: 5,
    name: "Apple",
    logo: "🍎",
    industry: "Consumer Electronics",
    location: "Cupertino, CA",
    employees: "160,000+",
    openPositions: 95,
    rating: 4.6,
    description:
      "Creating innovative products that enrich people's lives.",
    featured: true,
  },
  {
    id: 6,
    name: "Netflix",
    logo: "🔴",
    industry: "Entertainment",
    location: "Los Gatos, CA",
    employees: "12,000+",
    openPositions: 45,
    rating: 4.3,
    description:
      "The world's leading streaming entertainment service.",
    featured: false,
  },
  {
    id: 7,
    name: "Spotify",
    logo: "🟢",
    industry: "Music & Audio",
    location: "Stockholm, Sweden",
    employees: "8,000+",
    openPositions: 35,
    rating: 4.1,
    description:
      "Transforming the way people access music and podcasts worldwide.",
    featured: false,
  },
  {
    id: 8,
    name: "OpenAI",
    logo: "⚪",
    industry: "Artificial Intelligence",
    location: "San Francisco, CA",
    employees: "1,000+",
    openPositions: 50,
    rating: 4.8,
    description:
      "Building safe artificial general intelligence for the benefit of humanity.",
    featured: true,
  },
];

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");

  const industries = [...new Set(companiesData.map((c) => c.industry))];

  const filteredCompanies = companiesData.filter((company) => {
    const matchesSearch =
      searchQuery === "" ||
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesIndustry =
      industryFilter === "" || company.industry === industryFilter;

    return matchesSearch && matchesIndustry;
  });

  const featuredCompanies = filteredCompanies.filter((c) => c.featured);
  const allCompanies = filteredCompanies;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg gradient-bg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold">
              Top <span className="gradient-text">Companies</span>
            </h1>
          </div>
          <p className="text-muted-foreground">
            Discover amazing companies hiring on InternHunt
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass rounded-2xl p-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none"
              />
            </div>
            <div className="sm:w-48 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="flex-1 bg-transparent outline-none cursor-pointer"
              >
                <option value="">All Industries</option>
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Companies */}
        {featuredCompanies.length > 0 && !searchQuery && !industryFilter && (
          <div className="mb-12">
            <h2 className="text-xl font-semibold mb-6">Featured Companies</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredCompanies.slice(0, 4).map((company) => (
                <Link
                  key={company.id}
                  href={`/companies/${company.id}`}
                  className="glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 group"
                >
                  <div className="text-5xl mb-4">{company.logo}</div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-purple-400 transition-colors">
                    {company.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {company.industry}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-purple-400" />
                    <span className="gradient-text font-medium">
                      {company.openPositions} open positions
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* All Companies */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">All Companies</h2>
            <span className="text-sm text-muted-foreground">
              {allCompanies.length} companies
            </span>
          </div>
          <div className="grid gap-4">
            {allCompanies.map((company) => (
              <div
                key={company.id}
                className="glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="text-5xl">{company.logo}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{company.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{company.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {company.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      <span>{company.industry}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{company.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{company.employees}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold gradient-text">
                      {company.openPositions}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Open Jobs
                    </div>
                  </div>
                  <Link
                    href={`/companies/${company.id}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
                  >
                    <span>View Jobs</span>
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
