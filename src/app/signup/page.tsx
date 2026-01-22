"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  UserPlus,
  Github,
  Linkedin,
  Globe,
  Code,
  Phone,
  CheckCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const features = [
  "Access 10,000+ job listings",
  "Get personalized job recommendations",
  "Track your applications",
  "Connect with top employers",
];

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showOptional, setShowOptional] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    github: "",
    linkedin: "",
    portfolio: "",
    leetcode: "",
    codeforces: "",
    agreeTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const { signup } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const result = await signup({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone || undefined,
      github: formData.github || undefined,
      linkedin: formData.linkedin || undefined,
      portfolio: formData.portfolio || undefined,
      leetcode: formData.leetcode || undefined,
      codeforces: formData.codeforces || undefined,
    });

    if (result.success) {
      router.push(`/verify-otp?email=${encodeURIComponent(formData.email)}&type=verification`);
    } else {
      setError(result.error || "Something went wrong");
    }

    setIsLoading(false);
  };

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const getPasswordStrength = (password: string) => {
    if (password.length === 0) return { strength: 0, label: "" };
    if (password.length < 6) return { strength: 1, label: "Weak" };
    if (password.length < 10) return { strength: 2, label: "Medium" };
    if (password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)) {
      return { strength: 3, label: "Strong" };
    }
    return { strength: 2, label: "Medium" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left Side - Features */}
          <div className="hidden md:block sticky top-24">
            <h2 className="text-3xl font-bold mb-4">
              Start Your <span className="gradient-text">Career Journey</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of job seekers who have found their dream careers
              through InternHunt.
            </p>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side - Signup Form */}
          <div>
            <div className="text-center md:text-left mb-6">
              <h1 className="text-3xl font-bold mb-2">Create Account</h1>
              <p className="text-muted-foreground">
                Sign up to get started with InternHunt
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-2">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={formData.password}
                      onChange={(e) => updateFormData("password", e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full pl-12 pr-12 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full transition-colors ${
                              level <= passwordStrength.strength
                                ? passwordStrength.strength === 1
                                  ? "bg-red-500"
                                  : passwordStrength.strength === 2
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                                : "bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`text-xs ${
                        passwordStrength.strength === 1 ? "text-red-500" :
                        passwordStrength.strength === 2 ? "text-yellow-500" : "text-green-500"
                      }`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Optional Fields Toggle */}
                <button
                  type="button"
                  onClick={() => setShowOptional(!showOptional)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showOptional ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  Add coding profiles (optional)
                </button>

                {/* Optional Profile Fields */}
                {showOptional && (
                  <div className="space-y-4 pt-2 animate-fade-in">
                    {/* GitHub */}
                    <div>
                      <label htmlFor="github" className="block text-sm font-medium mb-2">
                        GitHub Profile
                      </label>
                      <div className="relative">
                        <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="url"
                          id="github"
                          value={formData.github}
                          onChange={(e) => updateFormData("github", e.target.value)}
                          placeholder="https://github.com/username"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* LinkedIn */}
                    <div>
                      <label htmlFor="linkedin" className="block text-sm font-medium mb-2">
                        LinkedIn Profile
                      </label>
                      <div className="relative">
                        <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="url"
                          id="linkedin"
                          value={formData.linkedin}
                          onChange={(e) => updateFormData("linkedin", e.target.value)}
                          placeholder="https://linkedin.com/in/username"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Portfolio */}
                    <div>
                      <label htmlFor="portfolio" className="block text-sm font-medium mb-2">
                        Portfolio Website
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="url"
                          id="portfolio"
                          value={formData.portfolio}
                          onChange={(e) => updateFormData("portfolio", e.target.value)}
                          placeholder="https://yourportfolio.com"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* LeetCode */}
                    <div>
                      <label htmlFor="leetcode" className="block text-sm font-medium mb-2">
                        LeetCode Profile
                      </label>
                      <div className="relative">
                        <Code className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="url"
                          id="leetcode"
                          value={formData.leetcode}
                          onChange={(e) => updateFormData("leetcode", e.target.value)}
                          placeholder="https://leetcode.com/username"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Codeforces */}
                    <div>
                      <label htmlFor="codeforces" className="block text-sm font-medium mb-2">
                        Codeforces Profile
                      </label>
                      <div className="relative">
                        <Code className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="url"
                          id="codeforces"
                          value={formData.codeforces}
                          onChange={(e) => updateFormData("codeforces", e.target.value)}
                          placeholder="https://codeforces.com/profile/username"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Terms Checkbox */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeTerms}
                    onChange={(e) => updateFormData("agreeTerms", e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-border text-purple-500 focus:ring-purple-500"
                    required
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to the{" "}
                    <Link href="/terms" className="text-purple-400 hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-purple-400 hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || !formData.agreeTerms}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl gradient-bg text-white font-semibold hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5" />
                      <span>Create Account</span>
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-purple-400 hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
