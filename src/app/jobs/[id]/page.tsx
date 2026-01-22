"use client";

import { use } from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Bookmark,
  Share2,
  Building2,
  DollarSign,
  Users,
  ArrowLeft,
  ExternalLink,
  CheckCircle,
} from "lucide-react";
import { jobsData } from "@/data/jobs";
import { JobCard } from "@/components/JobCard";

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const job = jobsData.find((j) => j.id === parseInt(id));

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold mb-2">Job Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The job you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-6 py-2 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  // Get similar jobs (same company or same type)
  const similarJobs = jobsData
    .filter(
      (j) => j.id !== job.id && (j.company === job.company || j.type === job.type)
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Jobs
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Job Header */}
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-5xl">{job.logo}</div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold mb-1">{job.title}</h1>
                  <p className="text-lg text-muted-foreground">{job.company}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    className="p-3 rounded-xl bg-secondary hover:bg-accent transition-colors"
                    aria-label="Save job"
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>
                  <button
                    className="p-3 rounded-xl bg-secondary hover:bg-accent transition-colors"
                    aria-label="Share job"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Posted {job.posted}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm px-3 py-1 rounded-full bg-secondary"
                  >
                    {tag}
                  </span>
                ))}
                <span className="text-sm px-3 py-1 rounded-full bg-purple-500/20 text-purple-400">
                  {job.type}
                </span>
              </div>

              <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl gradient-bg text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-[1.02]">
                <ExternalLink className="w-5 h-5" />
                Apply Now
              </button>
            </div>

            {/* Job Description */}
            <div className="glass rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">About the Role</h2>
              <p className="text-muted-foreground leading-relaxed">
                {job.description}
              </p>
            </div>

            {/* Requirements */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements?.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Company Card */}
            <div className="glass rounded-2xl p-6 mb-6">
              <h3 className="font-semibold mb-4">About the Company</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{job.logo}</div>
                <div>
                  <div className="font-medium">{job.company}</div>
                  <div className="text-sm text-muted-foreground">
                    Technology Company
                  </div>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="w-4 h-4" />
                  <span>10,000+ employees</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>100+ open positions</span>
                </div>
              </div>
              <Link
                href="/companies"
                className="mt-4 inline-flex items-center gap-2 text-sm text-purple-400 hover:underline"
              >
                View company profile
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {/* Similar Jobs */}
            {similarJobs.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Similar Jobs</h3>
                <div className="space-y-3">
                  {similarJobs.map((j) => (
                    <JobCard key={j.id} job={j} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
