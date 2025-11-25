"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields");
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
                Welcome Back to
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  CryptoVault
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Securely access your crypto portfolio and trade with confidence.
                Our platform provides real-time market data, instant transfers,
                and complete portfolio management.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4 pt-4">
              {[
                "Real-time cryptocurrency prices",
                "Secure and encrypted transactions",
                "Instant deposits and withdrawals",
                "Advanced portfolio tracking",
                "Multi-asset support",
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
              <h3 className="font-bold text-lg">Crypto Trading Insights</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="text-primary font-semibold">
                    Market Cap Matters:
                  </span>{" "}
                  Focus on cryptocurrencies with larger market capitalizations
                  for more stability and liquidity in your trades.
                </p>
                <p>
                  <span className="text-primary font-semibold">
                    Diversify Portfolio:
                  </span>{" "}
                  Spread your investments across different cryptocurrencies and
                  sectors to minimize risk and maximize returns.
                </p>
                <p>
                  <span className="text-primary font-semibold">
                    Stay Informed:
                  </span>{" "}
                  Follow market news, regulatory changes, and technology updates
                  that impact crypto valuations.
                </p>
                <p>
                  <span className="text-primary font-semibold">
                    Manage Risk:
                  </span>{" "}
                  Always set stop-loss limits and never invest more than you can
                  afford to lose in volatile assets.
                </p>
              </div>
            </div>

            {/* Crypto image placeholder */}
            <div className="relative h-64 rounded-xl border border-primary/30 bg-gradient-to-br from-secondary/20 to-primary/20 overflow-hidden">
              <svg
                className="w-full h-full"
                viewBox="0 0 300 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* FULL SVG BACKGROUND IMAGE */}
                <image
                  href="/block.jpg"
                  x="0"
                  y="0"
                  width="300"
                  height="300"
                  preserveAspectRatio="xMidYMid slice"
                />
              </svg>
            </div>
          </div>

          {/* Right side - Login Form */}
          <div className="w-full max-w-md mx-auto">
            <div className="p-8 rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
              <h3 className="text-2xl font-bold mb-6">Sign In</h3>

              <form onSubmit={handleLogin} className="space-y-4">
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

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all mt-6"
                >
                  Sign In
                </button>
              </form>

              <p className="text-center text-muted-foreground text-sm mt-6">
                Don't have an account?{" "}
                <Link
                  href="/signup"
                  className="text-primary hover:text-primary/80 font-semibold"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
