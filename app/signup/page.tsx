"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    const user = {
      email,
      password,
      username: email.split("@")[0],
      balance: 10000,
      portfolio: {},
      transactions: [],
    };

    localStorage.setItem("user", JSON.stringify(user));
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
      <Navbar />

      <div className="pt-32 px-4 pb-20 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="hidden lg:flex flex-col gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">
                Join
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  CryptoVault Today
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Start your crypto trading journey with our secure, user-friendly
                platform. Get instant access to real-time prices and begin
                building your portfolio.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4 pt-4">
              {[
                "No verification fees required",
                "Instant account activation",
                "Secure blockchain integration",
                "Multi-currency support",
                "24/7 customer support",
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  </div>
                  <p className="text-foreground">{benefit}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-6 border-t border-primary/20">
              <h3 className="font-bold text-lg">Why Start Trading Crypto?</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="text-primary font-semibold">
                    Accessibility:
                  </span>{" "}
                  Trade anytime, anywhere. Crypto markets operate 24/7 without
                  banking hours or geographical restrictions.
                </p>
                <p>
                  <span className="text-primary font-semibold">
                    Lower Barriers:
                  </span>{" "}
                  Start with minimal capital and no complex account verification
                  processes that traditional finance requires.
                </p>
                <p>
                  <span className="text-primary font-semibold">
                    Growth Potential:
                  </span>{" "}
                  Participate in the fastest-growing financial asset class with
                  potential for significant returns.
                </p>
                <p>
                  <span className="text-primary font-semibold">
                    Financial Freedom:
                  </span>{" "}
                  Take control of your assets without intermediaries. You own
                  your private keys, you control your money.
                </p>
              </div>
            </div>

            {/* Crypto image placeholder */}
            <div className="relative h-64 rounded-xl border border-primary/30 overflow-hidden">
              <img
                src="/blockchain.jpg"
                alt="Blockchain"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right side - Signup Form */}
          <div className="w-full max-w-md mx-auto">
            <div className="p-8 rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
              <h3 className="text-2xl font-bold mb-6">Create Account</h3>

              <form onSubmit={handleSignup} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-lg bg-destructive/20 border border-destructive/50 text-destructive text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all mt-6"
                >
                  Create Account
                </button>
              </form>

              <p className="text-center text-muted-foreground text-sm mt-6">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-primary hover:text-primary/80 font-semibold"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
