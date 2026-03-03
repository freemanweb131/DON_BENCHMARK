import { useLocation, useParams } from "wouter";
import {
  MapPin,
  PlusCircle,
  ChevronDown,
  User,
  LogOut,
  ArrowLeft,
  CreditCard,
  Landmark,
  CircleDollarSign,
} from "lucide-react";
import { getAccount, formatCurrency } from "@/lib/accounts";

export default function AccountHistory() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const account = getAccount(params.id || "");

  if (!account) {
    return (
      <div className="min-h-screen bg-[#f0f0f0] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Account not found</p>
          <button onClick={() => setLocation("/dashboard")} className="text-[#c8102e] mt-4 text-sm font-medium" data-testid="link-back-dashboard">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const accountIcon = account.type === "checking" ? <Landmark className="w-5 h-5 text-[#c8102e]" /> : account.type === "credit" ? <CreditCard className="w-5 h-5 text-[#c8102e]" /> : <CircleDollarSign className="w-5 h-5 text-[#c8102e]" />;

  return (
    <div className="min-h-screen bg-[#f0f0f0]" data-testid="page-account-history">
      {/* Top Navigation Bar */}
      <div className="bg-[#1a1a1a] text-white">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-1 px-6 py-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#c8102e] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xs" style={{ fontFamily: "'Playfair Display', serif" }}>BB</span>
              </div>
            </div>
            <a href="#" className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-atm-locator">
              <MapPin className="w-4 h-4" />
              ATM or Branch Locator
            </a>
            <a href="#" className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-add-account">
              <PlusCircle className="w-4 h-4" />
              Add account
            </a>
            <a href="#" className="flex items-center gap-1 text-white/80 text-sm transition-colors" data-testid="link-others">
              Others <ChevronDown className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" onClick={(e) => { e.preventDefault(); setLocation("/profile"); }} className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="link-my-profile">
              <User className="w-4 h-4" />
              My profile
            </a>
            <button onClick={() => setLocation("/")} className="flex items-center gap-1.5 text-white/80 text-sm transition-colors" data-testid="button-logout" aria-label="Log out">
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </div>
        </div>
      </div>

      {/* Account Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-5">
          <div className="flex items-center gap-2 mb-4">
            <button onClick={() => setLocation("/dashboard")} className="text-gray-500 flex items-center gap-1 text-sm" data-testid="button-back-dashboard">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#c8102e]/10 flex items-center justify-center flex-shrink-0">
                {accountIcon}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 uppercase tracking-wide" data-testid="text-account-name">{account.name}</h1>
                <p className="text-sm text-gray-500 mt-0.5">Account {account.number}</p>
              </div>
            </div>
            <div className="text-right">
              {account.type === "credit" ? (
                <div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-4xl font-bold text-[#2e7d32]" data-testid="text-account-balance">{account.creditScore}</span>
                    <span className="text-sm text-gray-500">credit score</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Available Credit: {formatCurrency(account.availableBalance)}</p>
                </div>
              ) : (
                <div>
                  <p className="text-3xl font-bold text-gray-900" data-testid="text-account-balance">{formatCurrency(account.balance)}</p>
                  <p className="text-xs text-gray-400 mt-1">Available Balance: {formatCurrency(account.availableBalance)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-6">
      </div>
    </div>
  );
}
