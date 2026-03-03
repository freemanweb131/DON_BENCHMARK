import { useLocation } from "wouter";
import {
  MapPin,
  PlusCircle,
  ChevronDown,
  User,
  CreditCard,
  ArrowRightLeft,
  MessageCircle,
  Smartphone,
  LogOut,
  Settings,
  CircleDollarSign,
  Landmark,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-[#f0f0f0]" data-testid="page-dashboard">
      {/* Dashboard Top Bar */}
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
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-white/80 text-sm transition-colors"
              data-testid="button-logout"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">

          {/* Left Column - Accounts */}
          <div className="col-span-8 space-y-4">
            {/* Checkings Account */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="card-checking">
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[#c8102e]/10 flex items-center justify-center">
                        <Landmark className="w-4 h-4 text-[#c8102e]" />
                      </div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Checkings Account</span>
                    </div>
                    <div className="text-gray-400 text-xs mt-1">Last login: November 2, 2021, 9:19 pm</div>
                    <div className="text-gray-400 text-xs">IP: 210.70.58</div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900" data-testid="text-checking-balance">$51,209.00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Checking Account */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="card-business-checking">
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[#c8102e]/10 flex items-center justify-center">
                        <CircleDollarSign className="w-4 h-4 text-[#c8102e]" />
                      </div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">(***1981) Business Checking Account</span>
                    </div>
                    <div className="text-gray-400 text-xs mt-1">CA</div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900" data-testid="text-business-balance">$12,309,060.00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Credit Account */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="card-credit">
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[#c8102e]/10 flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-[#c8102e]" />
                      </div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Credit Account</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="text-4xl font-bold text-[#2e7d32]" data-testid="text-credit-score">780</span>
                      <span className="text-sm text-gray-500">credit score</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Savings Account */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="card-savings">
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[#c8102e]/10 flex items-center justify-center">
                        <CircleDollarSign className="w-4 h-4 text-[#c8102e]" />
                      </div>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">(***9833) Savings Account</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900" data-testid="text-savings-balance">$1,642,735.00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-4 mt-2">
              <div className="bg-[#1a1a1a] rounded-md p-5 flex flex-col items-center justify-center gap-3 cursor-pointer" data-testid="action-transfer">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                  <ArrowRightLeft className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-sm font-medium">Transfer</span>
              </div>
              <div className="bg-[#1a1a1a] rounded-md p-5 flex flex-col items-center justify-center gap-3 cursor-pointer" data-testid="action-cards">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-sm font-medium">Cards</span>
              </div>
              <div className="bg-white rounded-md border border-gray-200 p-5 flex flex-col items-center justify-center gap-3 cursor-pointer" data-testid="action-deposit">
                <div className="w-12 h-12 rounded-lg bg-[#c8102e]/10 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-[#c8102e]" />
                </div>
                <span className="text-gray-800 text-sm font-medium">Deposit</span>
              </div>
              <div className="bg-white rounded-md border border-gray-200 p-5 flex flex-col items-center justify-center gap-3 cursor-pointer" data-testid="action-chat">
                <div className="w-12 h-12 rounded-lg bg-[#c8102e]/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[#c8102e]" />
                </div>
                <span className="text-gray-800 text-sm font-medium">24/7 Chat</span>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200 mt-2" data-testid="section-transactions">
              <div className="p-5 border-b border-gray-100">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Recent Transactions</h3>
                  <a href="#" className="text-[#c8102e] text-sm font-medium flex items-center gap-1" data-testid="link-view-all">
                    View All <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="divide-y divide-gray-50">
                <div className="px-5 py-4 flex items-center justify-between gap-2" data-testid="transaction-1">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                      <ArrowDownLeft className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Direct Deposit - Payroll</p>
                      <p className="text-xs text-gray-400">Oct 29, 2021</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600" data-testid="text-transaction-1-amount">+$8,450.00</span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-2" data-testid="transaction-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Wire Transfer - ABC Corp</p>
                      <p className="text-xs text-gray-400">Oct 28, 2021</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-red-500" data-testid="text-transaction-2-amount">-$25,000.00</span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-2" data-testid="transaction-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">POS Purchase - Whole Foods</p>
                      <p className="text-xs text-gray-400">Oct 27, 2021</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-red-500" data-testid="text-transaction-3-amount">-$342.18</span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-2" data-testid="transaction-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                      <ArrowDownLeft className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">ACH Credit - Investment Return</p>
                      <p className="text-xs text-gray-400">Oct 25, 2021</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600" data-testid="text-transaction-4-amount">+$12,500.00</span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-2" data-testid="transaction-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Bill Pay - Electric Company</p>
                      <p className="text-xs text-gray-400">Oct 24, 2021</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-red-500" data-testid="text-transaction-5-amount">-$189.50</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Cards & Settings */}
          <div className="col-span-4 space-y-4">
            {/* Bank Cards Stack */}
            <div className="relative h-[220px]" data-testid="section-cards">
              {/* Benchmark Bank Red Card */}
              <div className="absolute top-0 left-0 w-[260px] h-[160px] rounded-xl bg-gradient-to-br from-[#c8102e] to-[#8b0a1e] shadow-lg p-5 z-30" data-testid="card-debit-red">
                <div className="flex items-start justify-between gap-1 mb-8">
                  <div>
                    <p className="text-white/70 text-[10px] uppercase tracking-widest">Benchmark Bank</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-6 rounded-full bg-[#eb001b] opacity-80" />
                    <div className="w-6 h-6 rounded-full bg-[#f79e1b] opacity-80 -ml-3" />
                  </div>
                </div>
                <div className="text-white/80 text-xs tracking-[0.25em] mb-3 font-mono">
                  XXXX XXXX XXXX 4582
                </div>
                <div className="flex items-end justify-between gap-1">
                  <div>
                    <p className="text-white text-xs font-medium">JUSTIN THEOBALD</p>
                  </div>
                  <p className="text-white/60 text-[10px]">DEBIT</p>
                </div>
              </div>

              {/* Dark Card */}
              <div className="absolute top-4 left-[40px] w-[260px] h-[160px] rounded-xl bg-gradient-to-br from-[#2a2a2a] to-[#111] shadow-lg p-5 z-20" data-testid="card-debit-dark">
                <div className="flex items-start justify-between gap-1 mb-8">
                  <div>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest">Benchmark Bank</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 rounded-full bg-blue-500 opacity-70" />
                    <div className="w-5 h-5 rounded-full bg-blue-300 opacity-70 -ml-2.5" />
                  </div>
                </div>
                <div className="text-white/60 text-xs tracking-[0.25em] mb-3 font-mono">
                  XXXX XXXX XXXX 7291
                </div>
                <div className="flex items-end justify-between gap-1">
                  <p className="text-white/80 text-xs font-medium">JUSTIN THEOBALD</p>
                  <p className="text-white/40 text-[10px]">CREDIT</p>
                </div>
              </div>

              {/* Blue Card */}
              <div className="absolute top-8 left-[80px] w-[260px] h-[160px] rounded-xl bg-gradient-to-br from-[#1565c0] to-[#0d47a1] shadow-lg p-5 z-10" data-testid="card-debit-blue">
                <div className="flex items-start justify-between gap-1 mb-8">
                  <div>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest">Benchmark Bank</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 rounded-full bg-yellow-400 opacity-70" />
                    <div className="w-5 h-5 rounded-full bg-yellow-200 opacity-70 -ml-2.5" />
                  </div>
                </div>
                <div className="text-white/60 text-xs tracking-[0.25em] mb-3 font-mono">
                  XXXX XXXX XXXX 3018
                </div>
                <div className="flex items-end justify-between gap-1">
                  <p className="text-white/80 text-xs font-medium">JUSTIN THEOBALD</p>
                  <p className="text-white/40 text-[10px]">VISA</p>
                </div>
              </div>
            </div>

            {/* Settings / Quick Links */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="section-settings">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-400" />
                  Settings
                </h3>
              </div>
              <div className="divide-y divide-gray-50">
                <a href="#" className="px-4 py-3 flex items-center justify-between gap-1" data-testid="link-manage-alerts">
                  <span className="text-sm text-gray-600">Manage Alerts</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </a>
                <a href="#" className="px-4 py-3 flex items-center justify-between gap-1" data-testid="link-statements">
                  <span className="text-sm text-gray-600">Statements & Documents</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </a>
                <a href="#" className="px-4 py-3 flex items-center justify-between gap-1" data-testid="link-security">
                  <span className="text-sm text-gray-600">Security Settings</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </a>
                <a href="#" className="px-4 py-3 flex items-center justify-between gap-1" data-testid="link-beneficiaries">
                  <span className="text-sm text-gray-600">Manage Beneficiaries</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </a>
              </div>
            </div>

            {/* Account Summary */}
            <div className="bg-white rounded-md shadow-sm border border-gray-200" data-testid="section-summary">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Account Summary</h3>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Total Balance</span>
                  <span className="text-sm font-bold text-gray-900" data-testid="text-total-balance">$14,003,004.00</span>
                </div>
                <div className="w-full h-px bg-gray-100" />
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Checking</span>
                  <span className="text-sm font-medium text-gray-700">$51,209.00</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Business</span>
                  <span className="text-sm font-medium text-gray-700">$12,309,060.00</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm text-gray-500">Savings</span>
                  <span className="text-sm font-medium text-gray-700">$1,642,735.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
