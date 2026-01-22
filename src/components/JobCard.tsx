import Link from "next/link";
import { MapPin, Clock, Bookmark, ExternalLink } from "lucide-react";

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  logo: string;
  tags: string[];
  posted: string;
  description?: string;
  requirements?: string[];
}

interface JobCardProps {
  job: Job;
  variant?: "default" | "compact";
}

export function JobCard({ job, variant = "default" }: JobCardProps) {
  if (variant === "compact") {
    return (
      <Link
        href={`/jobs/${job.id}`}
        className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-purple-500/50 hover:bg-accent/50 transition-all duration-300 group"
      >
        <div className="text-3xl flex-shrink-0">{job.logo}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate group-hover:text-purple-400 transition-colors">
            {job.title}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{job.company}</p>
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="font-medium gradient-text text-sm">{job.salary}</div>
          <div className="text-xs text-muted-foreground">{job.posted}</div>
        </div>
      </Link>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-card border border-border hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="text-4xl">{job.logo}</div>
          <div>
            <Link
              href={`/jobs/${job.id}`}
              className="text-lg font-semibold hover:text-purple-400 transition-colors"
            >
              {job.title}
            </Link>
            <p className="text-muted-foreground">{job.company}</p>
          </div>
        </div>
        <button
          className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
          aria-label="Save job"
        >
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{job.posted}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
          >
            {tag}
          </span>
        ))}
        <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-400">
          {job.type}
        </span>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-lg font-bold gradient-text">{job.salary}</span>
        <Link
          href={`/jobs/${job.id}`}
          className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-all duration-300 hover:scale-105"
        >
          <span>Apply Now</span>
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
