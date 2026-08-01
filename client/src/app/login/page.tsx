"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FeatherIcon from "@/assets/feather-icon";
import Image from "next/image";
import { getData } from "@/services/api";
import { setToken } from "@/utils/cookies";

type Role = "Accountant" | "Admin";

interface LoginForm {
  username: string;
  password: string;
}

const ROLE_CONFIG = {
  Accountant: {
    label: "Accountant",
    badge: "Accountant Portal",
    btnBg: "bg-[#1a3a8f] hover:bg-[#142d70]",
    dotBg: "bg-[#1a3a8f]",
    badgeBg: "bg-[#dbeafe]",
    badgeText: "text-[#1e3a8a]",
    ring: "focus:ring-blue-100 focus:border-[#1a3a8f]",
    redirect: "/",
  },
  Admin: {
    label: "Admin",
    badge: "Admin Portal",
    btnBg: "bg-[#111827] hover:bg-[#000000]",
    dotBg: "bg-[#111827]",
    badgeBg: "bg-[#f3f4f6]",
    badgeText: "text-[#111827]",
    ring: "focus:ring-gray-200 focus:border-[#111827]",
    redirect: "/",
  },
} as const;

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <FeatherIcon icon="eye-open-login" />
  ) : (
    <FeatherIcon icon="eye-close-login" />
  );
}

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("Accountant");
  const [form, setForm] = useState<LoginForm>({ username: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cfg = ROLE_CONFIG[role];

  const handleRoleSwitch = (r: Role) => {
    setRole(r);
    setError("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.username.trim()) {
      setError("Please enter your username.");
      return;
    }
    if (!form.password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const endpoint = "/admin/auth/login";
      const res = await getData(endpoint, {
        username: form.username,
        password: form.password,
        role,
      });

      if (!res.success) {
        throw new Error(res.message || "Login failed");
      }

      if (res.token) {
        setToken(res.token, res.userRole, res.username);
      }
      router.push(cfg.redirect);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid credentials. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-3xl shadow-sm px-12 py-12">
          {/* Brand */}
          <div className="flex flex-col items-center mb-9">
            <div className="mb-2">
              <div className="w-20 h-full rounded-2xl flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  width={90}
                  height={40}
                  priority
                />
              </div>
            </div>
            <p className="text-xl font-bold text-logoblue tracking-tight mt-1">
              Grand Falcon
            </p>
            <p className="text-sm text-gray-400 mt-1">Real Estate Management</p>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-gray-100 rounded-2xl p-1.5 mb-6">
            {(["Accountant", "Admin"] as Role[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleSwitch(r)}
                className={`py-2.5 text-sm font-medium rounded-xl transition-all duration-150 ${
                  role === r
                    ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {ROLE_CONFIG[r].label}
              </button>
            ))}
          </div>

          {/* Role badge */}
          <div
            className={`inline-flex items-center gap-2 text-sm font-medium px-3.5 py-1.5 rounded-full mb-6 ${cfg.badgeBg} ${cfg.badgeText}`}
          >
            <span className={`w-2 h-2 rounded-full ${cfg.dotBg}`} />
            {cfg.badge}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
                autoComplete="username"
                disabled={loading}
                className={`w-full h-12 px-4 text-sm border border-gray-200 rounded-xl bg-white text-gray-900 placeholder:text-gray-300 outline-none transition-all focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed ${cfg.ring}`}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  disabled={loading}
                  className={`w-full h-12 px-4 pr-12 text-sm border border-gray-200 rounded-xl bg-white text-gray-900 placeholder:text-gray-300 outline-none transition-all focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed ${cfg.ring}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  <EyeIcon open={showPw} />
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full h-12 mt-2 text-sm font-semibold text-white rounded-xl transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${cfg.btnBg}`}
            >
              {loading ? (
                <>
                  <FeatherIcon
                    icon="theme-loader"
                    iconStrokeColor="#fff"
                    iconWidth={18}
                    iconHeight={18}
                  />
                  Signing in…
                </>
              ) : (
                `Sign in as ${cfg.label}`
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Grand Falcon &copy; {new Date().getFullYear()} &middot; Internal
          Portal
        </p>
      </div>
    </div>
  );
}
