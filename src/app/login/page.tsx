"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Shield, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const success = login(email, password);
    if (success) {
      router.push("/");
    } else {
      setError("Invalid email or password");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center">
              <Shield className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Intel Dashboard</h1>
              <p className="text-sm text-slate-400">
                Enterprise Risk Intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-xl p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Sign in to your account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="analyst@example.com"
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}
            >
              Sign in
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center mb-3">
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <button
                type="button"
                onClick={async () => {
                  setIsLoading(true);
                  await new Promise((resolve) => setTimeout(resolve, 500));
                  const success = login("admin@example.com", "password");
                  if (success) router.push("/");
                  setIsLoading(false);
                }}
                className="bg-gray-50 rounded-lg p-3 text-left hover:bg-gray-100 hover:ring-2 hover:ring-blue-500 transition-all cursor-pointer"
              >
                <p className="font-medium text-gray-900">Admin</p>
                <p className="text-gray-500">admin@example.com</p>
                <p className="text-gray-500">password</p>
              </button>
              <button
                type="button"
                onClick={async () => {
                  setIsLoading(true);
                  await new Promise((resolve) => setTimeout(resolve, 500));
                  const success = login("analyst@example.com", "password");
                  if (success) router.push("/");
                  setIsLoading(false);
                }}
                className="bg-gray-50 rounded-lg p-3 text-left hover:bg-gray-100 hover:ring-2 hover:ring-blue-500 transition-all cursor-pointer"
              >
                <p className="font-medium text-gray-900">Analyst</p>
                <p className="text-gray-500">analyst@example.com</p>
                <p className="text-gray-500">password</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
