export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: "credit" | "debit";
  amount: number;
  balance: number;
  reference: string;
  status: "completed" | "pending" | "failed";
}

export interface Account {
  id: string;
  name: string;
  type: "checking" | "business" | "savings" | "credit";
  number: string;
  balance: number;
  availableBalance: number;
  creditScore?: number;
  transactions: Transaction[];
}

export const accounts: Account[] = [
  {
    id: "checking",
    name: "Checkings Account",
    type: "checking",
    number: "****4582",
    balance: 51209.00,
    availableBalance: 50109.00,
    transactions: [
      { id: "chk-001", date: "2021-11-02", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 8450.00, balance: 51209.00, reference: "DD-2021110201", status: "completed" },
      { id: "chk-002", date: "2021-11-01", description: "ATM Withdrawal - Main St Branch", category: "Cash", type: "debit", amount: 500.00, balance: 42759.00, reference: "ATM-20211101", status: "completed" },
      { id: "chk-003", date: "2021-10-29", description: "POS Purchase - Whole Foods Market", category: "Groceries", type: "debit", amount: 342.18, balance: 43259.00, reference: "POS-20211029A", status: "completed" },
      { id: "chk-004", date: "2021-10-28", description: "Online Transfer to Savings", category: "Transfer", type: "debit", amount: 5000.00, balance: 43601.18, reference: "TRF-20211028", status: "completed" },
      { id: "chk-005", date: "2021-10-27", description: "Bill Pay - AT&T Wireless", category: "Utilities", type: "debit", amount: 189.50, balance: 48601.18, reference: "BP-20211027A", status: "completed" },
      { id: "chk-006", date: "2021-10-26", description: "Zelle Payment Received - Sarah M.", category: "Transfer", type: "credit", amount: 1200.00, balance: 48790.68, reference: "ZEL-20211026", status: "completed" },
      { id: "chk-007", date: "2021-10-25", description: "POS Purchase - Shell Gas Station", category: "Auto", type: "debit", amount: 67.42, balance: 47590.68, reference: "POS-20211025B", status: "completed" },
      { id: "chk-008", date: "2021-10-24", description: "ACH Debit - Netflix Subscription", category: "Entertainment", type: "debit", amount: 15.99, balance: 47658.10, reference: "ACH-20211024A", status: "completed" },
      { id: "chk-009", date: "2021-10-23", description: "Check Deposit #4521", category: "Income", type: "credit", amount: 3200.00, balance: 47674.09, reference: "CHK-20211023", status: "completed" },
      { id: "chk-010", date: "2021-10-22", description: "POS Purchase - Home Depot", category: "Home", type: "debit", amount: 428.33, balance: 44474.09, reference: "POS-20211022C", status: "completed" },
      { id: "chk-011", date: "2021-10-21", description: "Bill Pay - State Farm Insurance", category: "Insurance", type: "debit", amount: 312.00, balance: 44902.42, reference: "BP-20211021B", status: "completed" },
      { id: "chk-012", date: "2021-10-20", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 8450.00, balance: 45214.42, reference: "DD-20211020", status: "completed" },
    ],
  },
  {
    id: "business",
    name: "(***1981) Business Checking Account",
    type: "business",
    number: "****1981",
    balance: 12309060.00,
    availableBalance: 12309060.00,
    transactions: [
      { id: "bus-001", date: "2021-11-02", description: "Wire Transfer Received - Client ABC Corp", category: "Revenue", type: "credit", amount: 450000.00, balance: 12309060.00, reference: "WIR-2021110201", status: "completed" },
      { id: "bus-002", date: "2021-11-01", description: "Payroll Processing - 42 Employees", category: "Payroll", type: "debit", amount: 186500.00, balance: 11859060.00, reference: "PAY-20211101", status: "completed" },
      { id: "bus-003", date: "2021-10-30", description: "ACH Credit - Invoice #INV-2847", category: "Revenue", type: "credit", amount: 87500.00, balance: 12045560.00, reference: "ACH-20211030", status: "completed" },
      { id: "bus-004", date: "2021-10-29", description: "Wire Transfer - Office Lease Payment", category: "Rent", type: "debit", amount: 35000.00, balance: 11958060.00, reference: "WIR-20211029A", status: "completed" },
      { id: "bus-005", date: "2021-10-28", description: "ACH Debit - AWS Cloud Services", category: "Technology", type: "debit", amount: 12840.00, balance: 11993060.00, reference: "ACH-20211028B", status: "completed" },
      { id: "bus-006", date: "2021-10-27", description: "Wire Transfer Received - Client XYZ Ltd", category: "Revenue", type: "credit", amount: 325000.00, balance: 12005900.00, reference: "WIR-20211027", status: "completed" },
      { id: "bus-007", date: "2021-10-26", description: "ACH Debit - Business Insurance Premium", category: "Insurance", type: "debit", amount: 8750.00, balance: 11680900.00, reference: "ACH-20211026C", status: "completed" },
      { id: "bus-008", date: "2021-10-25", description: "Check #10482 - Equipment Purchase", category: "Equipment", type: "debit", amount: 24500.00, balance: 11689650.00, reference: "CHK-20211025", status: "completed" },
      { id: "bus-009", date: "2021-10-24", description: "Wire Transfer Received - Partnership Distribution", category: "Revenue", type: "credit", amount: 175000.00, balance: 11714150.00, reference: "WIR-20211024", status: "completed" },
      { id: "bus-010", date: "2021-10-23", description: "ACH Debit - Quarterly Tax Payment", category: "Tax", type: "debit", amount: 142000.00, balance: 11539150.00, reference: "ACH-20211023D", status: "completed" },
    ],
  },
  {
    id: "credit",
    name: "Credit Account",
    type: "credit",
    number: "****7291",
    balance: 0,
    availableBalance: 50000.00,
    creditScore: 780,
    transactions: [
      { id: "crd-001", date: "2021-11-01", description: "Payment Received - Thank You", category: "Payment", type: "credit", amount: 4200.00, balance: 0.00, reference: "PMT-20211101", status: "completed" },
      { id: "crd-002", date: "2021-10-28", description: "Amazon.com - Online Purchase", category: "Shopping", type: "debit", amount: 892.45, balance: 4200.00, reference: "POS-20211028D", status: "completed" },
      { id: "crd-003", date: "2021-10-26", description: "Delta Airlines - Flight Booking", category: "Travel", type: "debit", amount: 1450.00, balance: 3307.55, reference: "POS-20211026E", status: "completed" },
      { id: "crd-004", date: "2021-10-25", description: "Marriott Hotels - Reservation", category: "Travel", type: "debit", amount: 687.20, balance: 1857.55, reference: "POS-20211025F", status: "completed" },
      { id: "crd-005", date: "2021-10-24", description: "Restaurant - Capital Grille", category: "Dining", type: "debit", amount: 342.80, balance: 1170.35, reference: "POS-20211024G", status: "completed" },
      { id: "crd-006", date: "2021-10-22", description: "Best Buy - Electronics", category: "Shopping", type: "debit", amount: 827.55, balance: 827.55, reference: "POS-20211022H", status: "completed" },
    ],
  },
  {
    id: "savings",
    name: "(***9833) Savings Account",
    type: "savings",
    number: "****9833",
    balance: 1642735.00,
    availableBalance: 1642735.00,
    transactions: [
      { id: "sav-001", date: "2021-11-01", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 2845.12, balance: 1642735.00, reference: "INT-20211101", status: "completed" },
      { id: "sav-002", date: "2021-10-28", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 5000.00, balance: 1639889.88, reference: "TRF-20211028B", status: "completed" },
      { id: "sav-003", date: "2021-10-15", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 2780.50, balance: 1634889.88, reference: "INT-20211015", status: "completed" },
      { id: "sav-004", date: "2021-10-01", description: "Transfer from Business Checking", category: "Transfer", type: "credit", amount: 100000.00, balance: 1632109.38, reference: "TRF-20211001C", status: "completed" },
      { id: "sav-005", date: "2021-09-15", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 2650.88, balance: 1532109.38, reference: "INT-20210915", status: "completed" },
      { id: "sav-006", date: "2021-09-01", description: "Transfer from Business Checking", category: "Transfer", type: "credit", amount: 250000.00, balance: 1529458.50, reference: "TRF-20210901D", status: "completed" },
      { id: "sav-007", date: "2021-08-15", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 2210.00, balance: 1279458.50, reference: "INT-20210815", status: "completed" },
      { id: "sav-008", date: "2021-08-01", description: "Withdrawal to Checking", category: "Transfer", type: "debit", amount: 10000.00, balance: 1277248.50, reference: "TRF-20210801E", status: "completed" },
    ],
  },
];

export function getAccount(id: string): Account | undefined {
  return accounts.find((a) => a.id === id);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateLong(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
