import { useState } from "react";
import { useLocation } from "wouter";
import { Building2, FileText, Award, Car, Search, ChevronDown, Phone } from "lucide-react";
import heroImage from "@assets/ty57_1772505946134.png";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white" data-testid="page-home">
      {/* Top Black Bar */}
      <div className="bg-[#1a1a1a] text-white text-sm">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-1 px-4">
          <div className="flex items-center gap-0">
            <a href="#" className="flex items-center gap-1.5 px-3 py-2.5 text-white/90 transition-colors" data-testid="link-bank">
              <Building2 className="w-3.5 h-3.5" />
              <span className="font-semibold text-xs tracking-wide">BANK</span>
            </a>
            <a href="#" className="flex items-center gap-1.5 px-3 py-2.5 text-white/90 transition-colors" data-testid="link-title">
              <FileText className="w-3.5 h-3.5" />
              <span className="font-semibold text-xs tracking-wide">TITLE</span>
            </a>
            <a href="#" className="flex items-center gap-1.5 px-3 py-2.5 text-white/90 transition-colors" data-testid="link-premium">
              <Award className="w-3.5 h-3.5" />
              <span className="font-semibold text-xs tracking-wide">PREMIUM</span>
            </a>
            <a href="#" className="flex items-center gap-1.5 px-3 py-2.5 text-white/90 transition-colors" data-testid="link-auto">
              <Car className="w-3.5 h-3.5" />
              <span className="font-semibold text-xs tracking-wide">AUTO</span>
            </a>
          </div>
          <div className="flex items-center gap-0">
            <a href="#" className="px-3 py-2.5 text-white/90 transition-colors text-xs" data-testid="link-signin-top">Sign In</a>
            <span className="text-white/30">|</span>
            <a href="#" className="px-3 py-2.5 text-white/90 transition-colors text-xs" data-testid="link-locations">Locations & ATMs</a>
            <span className="text-white/30">|</span>
            <a href="#" className="flex items-center gap-1 px-3 py-2.5 text-white/90 transition-colors text-xs" data-testid="link-phone">
              <Phone className="w-3 h-3" />
              972.673.4000
            </a>
            <span className="text-white/30">|</span>
            <a href="#" className="px-3 py-2.5 text-white/90 transition-colors text-xs" data-testid="link-contact">Contact</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm relative z-10">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-1 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#c8102e] flex items-center justify-center flex-shrink-0" data-testid="logo-icon">
              <span className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>BB</span>
            </div>
            <div>
              <h1 className="text-[#c8102e] font-bold text-xl tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }} data-testid="text-bank-name">
                BENCHMARK BANK
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-bold text-gray-800 border border-gray-800 px-1 leading-tight">FDIC</span>
                <span className="text-[10px] text-gray-500 italic">FDIC-Insured · Backed by the full faith and credit of the U.S. Government</span>
              </div>
            </div>
          </div>

          <nav className="flex items-center" data-testid="nav-main" aria-label="Main navigation">
            <div className="flex items-center bg-[#c8102e] rounded-sm overflow-hidden">
              <a href="#" className="flex items-center gap-1 px-5 py-2.5 text-white text-sm font-medium border-r border-white/20" data-testid="link-personal">
                Personal <ChevronDown className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="flex items-center gap-1 px-5 py-2.5 text-white text-sm font-medium border-r border-white/20" data-testid="link-business">
                Business <ChevronDown className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="flex items-center gap-1 px-5 py-2.5 text-white text-sm font-medium border-r border-white/20" data-testid="link-loans">
                Loans <ChevronDown className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="flex items-center gap-1 px-5 py-2.5 text-white text-sm font-medium border-r border-white/20" data-testid="link-about">
                About <ChevronDown className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="flex items-center px-4 py-2.5 text-white" data-testid="button-search" aria-label="Search">
                <Search className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative w-full h-[280px]" data-testid="section-hero">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImage}
            alt="Benchmark Bank conference room"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1200px] mx-auto px-4 w-full">
            <h2
              className="text-white text-5xl font-bold italic"
              style={{ fontFamily: "'Playfair Display', serif" }}
              data-testid="text-hero-heading"
            >
              Welcome back. Log in here.
            </h2>
          </div>
        </div>
      </section>

      {/* Login Form Section */}
      <section className="bg-[#f5f5f5] py-16" data-testid="section-login">
        <div className="max-w-[1200px] mx-auto px-4 flex justify-center">
          <div className="bg-white rounded shadow-lg p-8 w-full max-w-md">
            <h3 className="text-[#c8102e] text-center font-bold text-sm tracking-widest mb-8" data-testid="text-login-heading">
              ONLINE BANKING LOGIN
            </h3>

            <form onSubmit={(e) => { e.preventDefault(); setLocation("/dashboard"); }} className="space-y-4" aria-label="Online banking login">
              <div>
                <label htmlFor="login-id" className="sr-only">Login ID</label>
                <div className="border border-gray-300 rounded">
                  <input
                    id="login-id"
                    type="text"
                    placeholder="Login ID"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="w-full px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/20 rounded bg-white"
                    data-testid="input-login-id"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <div className="border border-gray-300 rounded flex items-center">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/20 rounded bg-white"
                    data-testid="input-password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="px-3 text-xs font-semibold text-gray-500 whitespace-nowrap"
                    data-testid="button-show-password"
                    aria-pressed={showPassword}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#c8102e] text-white py-3.5 rounded font-bold text-base tracking-wide"
                data-testid="button-signin"
              >
                Sign In
              </button>
            </form>

            <div className="flex items-center justify-center gap-4 mt-5">
              <a href="#" className="text-[#c8102e] text-sm font-semibold" data-testid="link-forgot-password">
                Forgot password?
              </a>
              <a href="#" className="text-[#c8102e] text-sm font-semibold" data-testid="link-new-user">
                New user?
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
