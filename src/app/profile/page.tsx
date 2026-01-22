"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  MapPin,
  Calendar,
  Briefcase,
  Bookmark,
  Clock,
  Settings,
  Edit,
  Camera,
  ExternalLink,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Github,
  Linkedin,
  Globe,
} from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { jobsData } from "@/data/jobs";

// Dummy user data
const userData = {
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  avatar: "👨‍💻",
  location: "San Francisco, CA",
  joinDate: "January 2024",
  bio: "Software Engineer passionate about building great products. Currently looking for exciting opportunities in tech.",
  skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "GraphQL"],
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    portfolio: "https://alexjohnson.dev",
  },
};

// Dummy saved jobs
const savedJobs = jobsData.slice(0, 3);

// Dummy applications
const applications = [
  {
    id: 1,
    job: jobsData[0],
    status: "pending",
    appliedDate: "Jan 15, 2024",
  },
  {
    id: 2,
    job: jobsData[1],
    status: "reviewed",
    appliedDate: "Jan 12, 2024",
  },
  {
    id: 3,
    job: jobsData[2],
    status: "rejected",
    appliedDate: "Jan 10, 2024",
  },
  {
    id: 4,
    job: jobsData[3],
    status: "interview",
    appliedDate: "Jan 8, 2024",
  },
];

const tabs = [
  { id: "overview", label: "Overview", icon: User },
  { id: "saved", label: "Saved Jobs", icon: Bookmark },
  { id: "applications", label: "Applications", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

const getStatusConfig = (status: string) => {
  switch (status) {
    case "pending":
      return {
        label: "Pending",
        icon: Clock,
        color: "text-yellow-500",
        bg: "bg-yellow-500/20",
      };
    case "reviewed":
      return {
        label: "Reviewed",
        icon: AlertCircle,
        color: "text-blue-500",
        bg: "bg-blue-500/20",
      };
    case "interview":
      return {
        label: "Interview",
        icon: CheckCircle,
        color: "text-green-500",
        bg: "bg-green-500/20",
      };
    case "rejected":
      return {
        label: "Rejected",
        icon: XCircle,
        color: "text-red-500",
        bg: "bg-red-500/20",
      };
    default:
      return {
        label: "Unknown",
        icon: AlertCircle,
        color: "text-muted-foreground",
        bg: "bg-muted",
      };
  }
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl gradient-bg flex items-center justify-center text-5xl">
                {userData.avatar}
              </div>
              <button
                className="absolute -bottom-2 -right-2 p-2 rounded-full bg-secondary border border-border hover:bg-accent transition-colors"
                aria-label="Change avatar"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold">{userData.name}</h1>
                <button className="p-1 hover:bg-secondary rounded transition-colors">
                  <Edit className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <p className="text-muted-foreground mb-3">{userData.bio}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  <span>{userData.email}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{userData.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {userData.joinDate}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              <a
                href={userData.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={userData.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={userData.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "gradient-bg text-white"
                  : "bg-secondary hover:bg-accent text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Stats Cards */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-lg font-semibold mb-4">Your Activity</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">
                      {applications.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Applications
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">
                      {savedJobs.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Saved Jobs
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">1</div>
                    <div className="text-sm text-muted-foreground">
                      Interviews
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">85%</div>
                    <div className="text-sm text-muted-foreground">
                      Profile Complete
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Skills</h2>
                  <button className="text-sm text-purple-400 hover:underline">
                    Edit
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-secondary text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recent Applications */}
              <div className="md:col-span-2 glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Recent Applications</h2>
                  <button
                    onClick={() => setActiveTab("applications")}
                    className="text-sm text-purple-400 hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-3">
                  {applications.slice(0, 2).map((app) => {
                    const statusConfig = getStatusConfig(app.status);
                    return (
                      <div
                        key={app.id}
                        className="flex items-center gap-4 p-4 rounded-xl bg-secondary"
                      >
                        <div className="text-3xl">{app.job.logo}</div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium truncate">
                            {app.job.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {app.job.company}
                          </p>
                        </div>
                        <div
                          className={`flex items-center gap-1 px-3 py-1 rounded-full ${statusConfig.bg} ${statusConfig.color}`}
                        >
                          <statusConfig.icon className="w-4 h-4" />
                          <span className="text-sm">{statusConfig.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Saved Jobs Tab */}
          {activeTab === "saved" && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-muted-foreground">
                  You have {savedJobs.length} saved jobs
                </p>
              </div>
              <div className="grid gap-6">
                {savedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>
          )}

          {/* Applications Tab */}
          {activeTab === "applications" && (
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4">Your Applications</h2>
              <div className="space-y-4">
                {applications.map((app) => {
                  const statusConfig = getStatusConfig(app.status);
                  return (
                    <div
                      key={app.id}
                      className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-secondary"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="text-4xl">{app.job.logo}</div>
                        <div className="min-w-0">
                          <Link
                            href={`/jobs/${app.job.id}`}
                            className="font-semibold hover:text-purple-400 transition-colors truncate block"
                          >
                            {app.job.title}
                          </Link>
                          <p className="text-sm text-muted-foreground">
                            {app.job.company} • {app.job.location}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Applied on {app.appliedDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex items-center gap-2 px-4 py-2 rounded-full ${statusConfig.bg} ${statusConfig.color}`}
                        >
                          <statusConfig.icon className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {statusConfig.label}
                          </span>
                        </div>
                        <Link
                          href={`/jobs/${app.job.id}`}
                          className="p-2 rounded-lg bg-background hover:bg-accent transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-6">Account Settings</h2>
              <div className="space-y-6">
                {/* Profile Settings */}
                <div>
                  <h3 className="font-medium mb-4">Profile Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={userData.name}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue={userData.email}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        defaultValue={userData.location}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">
                        Portfolio URL
                      </label>
                      <input
                        type="url"
                        defaultValue={userData.links.portfolio}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none"
                      />
                  </div>
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="pt-6 border-t border-border">
                  <h3 className="font-medium mb-4">Notifications</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-muted-foreground">
                        Email notifications for new jobs
                      </span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-5 h-5 rounded text-purple-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-muted-foreground">
                        Application status updates
                      </span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-5 h-5 rounded text-purple-500"
                      />
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-muted-foreground">
                        Weekly job digest
                      </span>
                      <input
                        type="checkbox"
                        className="w-5 h-5 rounded text-purple-500"
                      />
                    </label>
                  </div>
                </div>

                {/* Save Button */}
                <div className="pt-6 border-t border-border">
                  <button className="px-6 py-3 rounded-xl gradient-bg text-white font-medium hover:opacity-90 transition-opacity">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
