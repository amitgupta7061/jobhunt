"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  MapPin,
  Calendar,
  Bookmark,
  Clock,
  Settings,
  Camera,
  ExternalLink,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Github,
  Linkedin,
  Globe,
  Code,
  Phone,
  Save,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { JobCard } from "@/components/JobCard";
import { jobsData } from "@/data/jobs";

// Dummy saved jobs and applications
const savedJobs = jobsData.slice(0, 3);
const applications = [
  { id: 1, job: jobsData[0], status: "pending", appliedDate: "Jan 15, 2024" },
  { id: 2, job: jobsData[1], status: "reviewed", appliedDate: "Jan 12, 2024" },
  { id: 3, job: jobsData[2], status: "rejected", appliedDate: "Jan 10, 2024" },
  { id: 4, job: jobsData[3], status: "interview", appliedDate: "Jan 8, 2024" },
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
      return { label: "Pending", icon: Clock, color: "text-yellow-500", bg: "bg-yellow-500/20" };
    case "reviewed":
      return { label: "Reviewed", icon: AlertCircle, color: "text-blue-500", bg: "bg-blue-500/20" };
    case "interview":
      return { label: "Interview", icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/20" };
    case "rejected":
      return { label: "Rejected", icon: XCircle, color: "text-red-500", bg: "bg-red-500/20" };
    default:
      return { label: "Unknown", icon: AlertCircle, color: "text-muted-foreground", bg: "bg-muted" };
  }
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { user, isLoading, refreshUser } = useAuth();
  const router = useRouter();

  // Settings form state
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    location: "",
    phone: "",
    github: "",
    linkedin: "",
    portfolio: "",
    leetcode: "",
    codeforces: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Initialize form with user data
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        bio: user.bio || "",
        location: user.location || "",
        phone: user.phone || "",
        github: user.github || "",
        linkedin: user.linkedin || "",
        portfolio: user.portfolio || "",
        leetcode: user.leetcode || "",
        codeforces: user.codeforces || "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  const handleSaveSettings = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        setSaveMessage({ type: "error", text: result.error || "Failed to save changes" });
      } else {
        setSaveMessage({ type: "success", text: "Profile updated successfully!" });
        await refreshUser();
        // Auto-hide success message after 3 seconds
        setTimeout(() => setSaveMessage(null), 3000);
      }
    } catch {
      setSaveMessage({ type: "error", text: "Something went wrong" });
    }

    setIsSaving(false);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSaveMessage(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const skills = ["React", "TypeScript", "Node.js", "Python", "AWS", "GraphQL"];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl gradient-bg flex items-center justify-center text-4xl font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button
                className="absolute -bottom-2 -right-2 p-2 rounded-full bg-secondary border border-border hover:bg-accent transition-colors"
                aria-label="Change avatar"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                {user.isVerified && (
                  <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-500">
                    <CheckCircle className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>
              <p className="text-muted-foreground mb-3">{user.bio || "No bio added yet"}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.phone && (
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <span>{user.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {user.github && (
                <a href={user.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              )}
              {user.linkedin && (
                <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {user.portfolio && (
                <a href={user.portfolio} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              )}
              {user.leetcode && (
                <a href={user.leetcode} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors" title="LeetCode">
                  <Code className="w-5 h-5" />
                </a>
              )}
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
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-6">
                <h2 className="text-lg font-semibold mb-4">Your Activity</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">{applications.length}</div>
                    <div className="text-sm text-muted-foreground">Applications</div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">{savedJobs.length}</div>
                    <div className="text-sm text-muted-foreground">Saved Jobs</div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">1</div>
                    <div className="text-sm text-muted-foreground">Interviews</div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="text-2xl font-bold gradient-text">85%</div>
                    <div className="text-sm text-muted-foreground">Profile Complete</div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Skills</h2>
                  <button className="text-sm text-purple-400 hover:underline">Edit</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 rounded-full bg-secondary text-sm">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Recent Applications</h2>
                  <button onClick={() => setActiveTab("applications")} className="text-sm text-purple-400 hover:underline">View all</button>
                </div>
                <div className="space-y-3">
                  {applications.slice(0, 2).map((app) => {
                    const statusConfig = getStatusConfig(app.status);
                    return (
                      <div key={app.id} className="flex items-center gap-4 p-4 rounded-xl bg-secondary">
                        <div className="text-3xl">{app.job.logo}</div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium truncate">{app.job.title}</h3>
                          <p className="text-sm text-muted-foreground">{app.job.company}</p>
                        </div>
                        <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${statusConfig.bg} ${statusConfig.color}`}>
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

          {activeTab === "saved" && (
            <div>
              <p className="text-muted-foreground mb-4">You have {savedJobs.length} saved jobs</p>
              <div className="grid gap-6">
                {savedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "applications" && (
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4">Your Applications</h2>
              <div className="space-y-4">
                {applications.map((app) => {
                  const statusConfig = getStatusConfig(app.status);
                  return (
                    <div key={app.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-secondary">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="text-4xl">{app.job.logo}</div>
                        <div className="min-w-0">
                          <Link href={`/jobs/${app.job.id}`} className="font-semibold hover:text-purple-400 transition-colors truncate block">
                            {app.job.title}
                          </Link>
                          <p className="text-sm text-muted-foreground">{app.job.company} • {app.job.location}</p>
                          <p className="text-xs text-muted-foreground mt-1">Applied on {app.appliedDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${statusConfig.bg} ${statusConfig.color}`}>
                          <statusConfig.icon className="w-4 h-4" />
                          <span className="text-sm font-medium">{statusConfig.label}</span>
                        </div>
                        <Link href={`/jobs/${app.job.id}`} className="p-2 rounded-lg bg-background hover:bg-accent transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-6">Account Settings</h2>
              
              {saveMessage && (
                <div className={`mb-6 p-4 rounded-xl ${
                  saveMessage.type === "success" 
                    ? "bg-green-500/10 border border-green-500/20 text-green-400" 
                    : "bg-red-500/10 border border-red-500/20 text-red-400"
                }`}>
                  {saveMessage.text}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Profile Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name} 
                        onChange={(e) => updateFormData("name", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Email</label>
                      <input 
                        type="email" 
                        value={user.email} 
                        disabled 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border opacity-50 cursor-not-allowed" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Location</label>
                      <input 
                        type="text" 
                        value={formData.location} 
                        onChange={(e) => updateFormData("location", e.target.value)}
                        placeholder="e.g. San Francisco, CA" 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Phone</label>
                      <input 
                        type="tel" 
                        value={formData.phone} 
                        onChange={(e) => updateFormData("phone", e.target.value)}
                        placeholder="+91 9876543210" 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm text-muted-foreground mb-2">Bio</label>
                      <textarea 
                        value={formData.bio} 
                        onChange={(e) => updateFormData("bio", e.target.value)}
                        placeholder="Tell us about yourself..." 
                        rows={3} 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none resize-none" 
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-medium mb-4">Coding Profiles</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">GitHub</label>
                      <input 
                        type="url" 
                        value={formData.github} 
                        onChange={(e) => updateFormData("github", e.target.value)}
                        placeholder="https://github.com/username" 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">LinkedIn</label>
                      <input 
                        type="url" 
                        value={formData.linkedin} 
                        onChange={(e) => updateFormData("linkedin", e.target.value)}
                        placeholder="https://linkedin.com/in/username" 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Portfolio</label>
                      <input 
                        type="url" 
                        value={formData.portfolio} 
                        onChange={(e) => updateFormData("portfolio", e.target.value)}
                        placeholder="https://yourportfolio.com" 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">LeetCode</label>
                      <input 
                        type="url" 
                        value={formData.leetcode} 
                        onChange={(e) => updateFormData("leetcode", e.target.value)}
                        placeholder="https://leetcode.com/username" 
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 outline-none" 
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <button 
                    onClick={handleSaveSettings}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    {isSaving ? "Saving..." : "Save Changes"}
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
