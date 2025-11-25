"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CryptoCard } from "@/components/crypto-card";
import { Navbar } from "@/components/navbar";
import { ArrowUpRight, ArrowDownLeft, TrendingUp } from "lucide-react";

interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap_rank: number;
}

export default function Home() {
  const [cryptos, setCryptos] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCryptos = async () => {
      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=8&sparkline=false&price_change_percentage=24h",
          { signal: controller.signal }
        );

        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setCryptos(data);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error fetching crypto data:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCryptos();
    const interval = setInterval(fetchCryptos, 30000);

    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
      <Navbar />

      {/* Hero Section */}
      <div className="relative overflow-hidden px-4 pt-20 pb-40 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div className="flex flex-col gap-6">
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                  Your Gateway to
                  <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Crypto Trading
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                  Trade cryptocurrencies with confidence on our secure,
                  user-friendly platform. Access real-time prices, instant
                  transfers, and complete portfolio management.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link
                  href="/login"
                  className="px-8 py-3 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  Get Started
                </Link>
                <Link
                  href="/signup"
                  className="px-8 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all"
                >
                  Create Account
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div>
                  <p className="text-2xl font-bold text-primary">24/7</p>
                  <p className="text-sm text-muted-foreground">Trading</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">8000+</p>
                  <p className="text-sm text-muted-foreground">Assets</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">$0</p>
                  <p className="text-sm text-muted-foreground">Fees</p>
                </div>
              </div>
            </div>

            {/* Hero Image Placeholder */}
            <div className="relative h-96 sm:h-full min-h-96 rounded-2xl overflow-hidden border border-primary/30 bg-gradient-to-br from-secondary/20 to-primary/20">
              <svg
                className="w-full h-full"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Full background image */}
                <image
                  href="/blockchain.jpg"
                  x="0"
                  y="0"
                  width="400"
                  height="400"
                  preserveAspectRatio="xMidYMid slice"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Live Crypto Prices Section */}
      <div className="relative px-4 py-20 bg-gradient-to-b from-transparent via-[#1a1530]/50 to-transparent">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
              Welcome to CryptoVault
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Your premier destination for cryptocurrency trading, real-time
              market insights, and secure portfolio management. Track live
              prices, make instant deposits, and grow your crypto wealth with
              confidence.
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Live Market Prices
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real-time cryptocurrency prices updated every 30 seconds from
              global exchanges
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-32 bg-card border border-border rounded-xl animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {cryptos.map((crypto) => (
                <CryptoCard key={crypto.id} crypto={crypto} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="relative px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Platform Features
          </h2>
          <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
            Explore the powerful features that make our crypto trading platform
            secure, efficient, and user-friendly
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Real-Time Prices",
                desc: "Live market data updated every 30 seconds",
              },
              {
                icon: ArrowDownLeft,
                title: "Instant Deposits",
                desc: "Quick and secure deposit options",
              },
              {
                icon: ArrowUpRight,
                title: "Fast Transfers",
                desc: "Transfer crypto instantly between users",
              },
              {
                icon: TrendingUp,
                title: "Portfolio Tracking",
                desc: "Monitor all your assets in one place",
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all group"
                >
                  <Icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative px-4 py-20 bg-gradient-to-b from-transparent via-[#1a1530]/50 to-transparent">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
              Instant Deposits
            </h2>
            <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto">
              Fast, secure, and convenient ways to fund your crypto trading
              account with multiple payment methods
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Bank Transfer",
                desc: "Direct wire transfers with competitive rates. Perfect for larger deposits with high security standards and instant confirmation.",
              },
              {
                title: "Credit / Debit Card",
                desc: "Instant deposits using your credit or debit card. Funds available immediately to start trading with minimal processing time.",
              },
              {
                title: "Digital Wallets",
                desc: "Connect your PayPal, Apple Pay, or Google Pay for quick funding. The fastest way to deposit with industry-leading security.",
              },
            ].map((method, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-primary/30 bg-card/50 hover:bg-card hover:border-primary/50 transition-all"
              >
                <h3 className="font-bold text-lg mb-2 text-primary">
                  {method.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comprehensive Crypto Education Section */}
      <div className="relative px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
              Understanding Cryptocurrency
            </h2>
            <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto">
              Learn the fundamentals of crypto trading and blockchain technology
              to make informed investment decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* What is Cryptocurrency */}
            <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card/50 to-card/20">
              <h3 className="text-2xl font-bold mb-3 text-primary">
                What is Cryptocurrency?
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cryptocurrency is a digital or virtual form of currency that
                operates on decentralized networks using blockchain technology.
                Unlike traditional currencies controlled by governments and
                central banks, cryptocurrencies are managed by distributed
                networks of computers, making them secure, transparent, and
                resistant to censorship.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Bitcoin, the first cryptocurrency created in 2009, paved the way
                for thousands of alternative cryptocurrencies (altcoins) like
                Ethereum, which introduced smart contracts and expanded
                blockchain capabilities beyond simple transactions.
              </p>
            </div>

            {/* Why Trade Crypto */}
            <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card/50 to-card/20">
              <h3 className="text-2xl font-bold mb-3 text-primary">
                Why Trade Cryptocurrency?
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cryptocurrency trading offers unique advantages: high volatility
                creates profit opportunities, 24/7 market availability allows
                trading at any time, and low barriers to entry make it
                accessible to everyone. The crypto market operates globally
                without intermediaries, reducing fees and enabling faster
                transactions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you're seeking portfolio diversification, long-term
                investment opportunities, or active trading, the cryptocurrency
                market provides various strategies to match your financial goals
                and risk tolerance.
              </p>
            </div>

            {/* Blockchain Technology */}
            <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card/50 to-card/20">
              <h3 className="text-2xl font-bold mb-3 text-primary">
                Understanding Blockchain
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Blockchain is the underlying technology powering cryptocurrency.
                It's a distributed ledger that records transactions in blocks,
                cryptographically linked in a chain. Each block contains data
                from previous blocks, creating an immutable record that's
                extremely difficult to alter or forge.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This decentralized architecture ensures security, transparency,
                and consensus among network participants. Every transaction is
                verified by network nodes through cryptographic algorithms,
                eliminating the need for a trusted intermediary.
              </p>
            </div>

            {/* Key Concepts */}
            <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card/50 to-card/20">
              <h3 className="text-2xl font-bold mb-3 text-primary">
                Key Crypto Concepts
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    <strong className="text-foreground">Volatility:</strong>{" "}
                    Crypto prices fluctuate significantly, creating trading
                    opportunities but also risks
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    <strong className="text-foreground">Wallet:</strong> Digital
                    storage for your crypto assets, secured by private keys
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    <strong className="text-foreground">Exchange:</strong>{" "}
                    Platform where cryptocurrencies are bought, sold, and traded
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    <strong className="text-foreground">Mining:</strong> Process
                    of validating transactions and earning crypto rewards
                  </span>
                </li>
              </ul>
            </div>

            {/* Market Dynamics */}
            <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card/50 to-card/20">
              <h3 className="text-2xl font-bold mb-3 text-primary">
                Market Dynamics
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cryptocurrency markets are driven by supply and demand,
                regulatory news, technological developments, and market
                sentiment. Unlike traditional markets with fixed hours, crypto
                trades 24/7 across global exchanges, providing continuous
                trading opportunities.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Price movements can be dramatic and rapid, influenced by
                institutional adoption, government policy changes, and community
                sentiment. Understanding these dynamics helps traders make
                better decisions and manage risks effectively.
              </p>
            </div>

            {/* Risk Management */}
            <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card/50 to-card/20">
              <h3 className="text-2xl font-bold mb-3 text-primary">
                Risk Management
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Smart crypto trading requires disciplined risk management. Never
                invest more than you can afford to lose, and diversify your
                portfolio across different assets and sectors. Set clear profit
                targets and stop-loss limits to protect your investments from
                major losses.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Store your assets securely in reputable wallets, enable
                two-factor authentication, and keep your private keys safe.
                Continuous learning and staying informed about market trends are
                essential for long-term success.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Investment Strategies Section */}
      <div className="relative px-4 py-20 bg-gradient-to-b from-transparent via-[#1a1530]/50 to-transparent">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            Popular Trading Strategies
          </h2>
          <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
            Different approaches to maximize returns and manage risk in the
            crypto market
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "HODL (Buy & Hold)",
                desc: "Long-term investment strategy where traders buy cryptocurrency and hold it for extended periods, believing in its future value appreciation.",
              },
              {
                title: "Day Trading",
                desc: "Active trading strategy involving buying and selling cryptocurrencies within a single day to profit from short-term price fluctuations.",
              },
              {
                title: "Dollar-Cost Averaging",
                desc: "Consistent investment approach where you invest a fixed amount regularly, reducing the impact of price volatility and building wealth over time.",
              },
              {
                title: "Swing Trading",
                desc: "Medium-term strategy capturing price swings over days or weeks, using technical analysis to identify entry and exit points.",
              },
              {
                title: "Staking & Yield",
                desc: "Earn passive income by holding certain cryptocurrencies that pay rewards for network participation or lending your assets.",
              },
              {
                title: "Diversification",
                desc: "Spread investments across multiple cryptocurrencies and sectors to reduce risk and increase chances of portfolio growth.",
              },
            ].map((strategy, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-primary/30 bg-card/50 hover:bg-card hover:border-primary/50 transition-all"
              >
                <h3 className="font-bold text-lg mb-2 text-primary">
                  {strategy.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {strategy.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative px-4 py-20 bg-gradient-to-r from-secondary/20 via-primary/10 to-secondary/20 border-y border-primary/20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to start trading?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of crypto traders on our secure platform. Sign up in
            seconds and access your dashboard.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
          >
            Get Started Now
          </Link>
        </div>
      </div>

      {/* Footer with Crypto Information */}
      <footer className="border-t border-primary/20 bg-gradient-to-b from-transparent to-[#0a0515]">
        <div className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {/* Platform Info */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-primary">CryptoVault</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  A secure, modern platform for cryptocurrency trading and
                  portfolio management. Trade with confidence using real-time
                  market data and advanced tools.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h3 className="font-bold text-foreground">Platform</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link
                      href="/login"
                      className="hover:text-primary transition-colors"
                    >
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/signup"
                      className="hover:text-primary transition-colors"
                    >
                      Create Account
                    </Link>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Security
                    </a>
                  </li>
                </ul>
              </div>

              {/* Learning Resources */}
              <div className="space-y-4">
                <h3 className="font-bold text-foreground">Learn</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Crypto Basics
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Trading Guide
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Market Analysis
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Risk Management
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div className="space-y-4">
                <h3 className="font-bold text-foreground">Legal</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Cookie Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors"
                    >
                      Disclaimer
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-primary/20 pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground text-center sm:text-left">
                  Copyright © 2025 CryptoVault. All rights reserved.
                  Cryptocurrency trading involves risk. Always conduct thorough
                  research before investing.
                </p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    Twitter
                  </a>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    Discord
                  </a>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
