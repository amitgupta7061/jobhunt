import Link from "next/link";
import {
  Search,
  MapPin,
  Briefcase,
  Users,
  Building2,
  TrendingUp,
  Star,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  Clock,
} from "lucide-react";

// Dummy featured jobs data
const featuredJobs = [
  {
    id: 1,
    title: "Software Engineer Intern",
    company: "Google",
    location: "Mountain View, CA",
    salary: "$8,000/month",
    type: "Internship",
    logo: "🔵",
    tags: ["Remote", "Full-time"],
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Product Design Intern",
    company: "Meta",
    location: "Menlo Park, CA",
    salary: "$7,500/month",
    type: "Internship",
    logo: "🔷",
    tags: ["Hybrid", "Full-time"],
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "Data Science Intern",
    company: "Amazon",
    location: "Seattle, WA",
    salary: "$9,000/month",
    type: "Internship",
    logo: "🟠",
    tags: ["On-site", "Full-time"],
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "Microsoft",
    location: "Redmond, WA",
    salary: "$120,000/year",
    type: "Full-time",
    logo: "🟦",
    tags: ["Remote", "Full-time"],
    posted: "1 week ago",
  },
  {
    id: 5,
    title: "ML Engineer Intern",
    company: "OpenAI",
    location: "San Francisco, CA",
    salary: "$10,000/month",
    type: "Internship",
    logo: "⚪",
    tags: ["On-site", "Full-time"],
    posted: "5 days ago",
  },
  {
    id: 6,
    title: "Backend Developer",
    company: "Netflix",
    location: "Los Gatos, CA",
    salary: "$150,000/year",
    type: "Full-time",
    logo: "🔴",
    tags: ["Remote", "Full-time"],
    posted: "2 weeks ago",
  },
];

const stats = [
  { label: "Active Jobs", value: "10,000+", icon: Briefcase },
  { label: "Companies", value: "500+", icon: Building2 },
  { label: "Job Seekers", value: "50,000+", icon: Users },
  { label: "Success Rate", value: "94%", icon: TrendingUp },
];

const features = [
  {
    icon: Zap,
    title: "Real-time Updates",
    description:
      "Get instant notifications for new job postings matching your preferences.",
  },
  {
    icon: Shield,
    title: "Verified Companies",
    description:
      "All companies are verified to ensure legitimate and safe job opportunities.",
  },
  {
    icon: Clock,
    title: "Quick Apply",
    description:
      "Apply to multiple jobs in seconds with your saved profile and resume.",
  },
  {
    icon: Star,
    title: "Smart Matching",
    description:
      "Our AI matches you with the perfect opportunities based on your skills.",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer at Google",
    avatar: "👩‍💻",
    content:
      "InternHunt helped me land my dream internship at Google. The platform is incredibly easy to use!",
  },
  {
    name: "Michael Chen",
    role: "Product Manager at Meta",
    avatar: "👨‍💼",
    content:
      "I found amazing opportunities that I couldn't find anywhere else. Highly recommended!",
  },
  {
    name: "Emily Rodriguez",
    role: "Data Scientist at Amazon",
    avatar: "👩‍🔬",
    content:
      "The job matching feature saved me so much time. Within a week, I had multiple interviews!",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float stagger-2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-medium mb-6 animate-slide-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>10,000+ new jobs this week</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 animate-slide-up stagger-1">
              Find Your Dream
              <span className="block gradient-text">Internship & Job</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up stagger-2">
              Discover amazing career opportunities from top companies like
              Google, Microsoft, Amazon, and more. Start your journey today.
            </p>

            {/* Search Bar */}
            <div className="glass rounded-2xl p-3 max-w-3xl mx-auto animate-slide-up stagger-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex-1 flex items-center gap-3 bg-background rounded-xl px-4 py-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="City or remote"
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <button className="gradient-bg text-white font-semibold px-8 py-3 rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            {/* Quick tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6 animate-slide-up stagger-4">
              <span className="text-muted-foreground text-sm">Popular:</span>
              {["Software Engineer", "Data Science", "Product Design", "Marketing"].map(
                (tag) => (
                  <Link
                    key={tag}
                    href={`/jobs?q=${tag}`}
                    className="text-sm px-3 py-1 rounded-full bg-secondary hover:bg-accent transition-colors"
                  >
                    {tag}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`glass rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300 animate-slide-up stagger-${index + 1}`}
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Opportunities</h2>
              <p className="text-muted-foreground">
                Hand-picked jobs from top companies
              </p>
            </div>
            <Link
              href="/jobs"
              className="mt-4 sm:mt-0 flex items-center gap-2 text-sm font-medium gradient-text hover:opacity-80 transition-opacity"
            >
              View all jobs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="glass rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{job.logo}</div>
                  <span className="text-xs text-muted-foreground">{job.posted}</span>
                </div>
                <h3 className="text-lg font-semibold mb-1 group-hover:text-purple-400 transition-colors">
                  {job.title}
                </h3>
                <p className="text-muted-foreground mb-3">{job.company}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold gradient-text">{job.salary}</span>
                  <div className="flex gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full bg-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose InternHunt?</h2>
            <p className="text-muted-foreground">
              We provide the tools and resources you need to land your dream job.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 animate-slide-up stagger-${index + 1}`}
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
            <p className="text-muted-foreground">
              Hear from people who found their dream jobs through InternHunt.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`glass rounded-2xl p-6 animate-slide-up stagger-${index + 1}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl gradient-bg p-12 lg:p-20 text-center">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto mb-8">
                Join thousands of job seekers who have found their dream careers
                through InternHunt.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/signup"
                  className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-900 font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                >
                  <CheckCircle className="w-5 h-5" />
                  Get Started Free
                </Link>
                <Link
                  href="/jobs"
                  className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white/20 text-white font-semibold backdrop-blur-sm hover:bg-white/30 transition-all duration-300"
                >
                  Browse Jobs
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
