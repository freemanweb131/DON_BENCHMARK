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
    number: "****6284",
    balance: 317200.00,
    availableBalance: 317050.00,
    transactions: [
      { id: "chk-001", date: "2026-07-15", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 317200.00, reference: "DD-20260715", status: "completed" },
      { id: "chk-002", date: "2026-07-11", description: "POS Purchase - Trader Joe's", category: "Groceries", type: "debit", amount: 143.28, balance: 310400.00, reference: "POS-20260711A", status: "completed" },
      { id: "chk-003", date: "2026-07-08", description: "Bill Pay - ConEd Electric", category: "Utilities", type: "debit", amount: 178.45, balance: 310543.28, reference: "BP-20260708", status: "completed" },
      { id: "chk-004", date: "2026-07-05", description: "ACH Debit - Verizon Wireless", category: "Utilities", type: "debit", amount: 182.00, balance: 310721.73, reference: "ACH-20260705", status: "completed" },
      { id: "chk-005", date: "2026-07-02", description: "Zelle Payment Received - Megan W.", category: "Transfer", type: "credit", amount: 500.00, balance: 310903.73, reference: "ZEL-20260702", status: "completed" },
      { id: "chk-006", date: "2026-06-30", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 310403.73, reference: "DD-20260630", status: "completed" },
      { id: "chk-007", date: "2026-06-27", description: "POS Purchase - Whole Foods Market", category: "Groceries", type: "debit", amount: 211.67, balance: 303603.73, reference: "POS-20260627A", status: "completed" },
      { id: "chk-008", date: "2026-06-24", description: "ACH Debit - State Farm Insurance", category: "Insurance", type: "debit", amount: 287.00, balance: 303815.40, reference: "ACH-20260624", status: "completed" },
      { id: "chk-009", date: "2026-06-21", description: "Zelle Payment Sent - Rachel K.", category: "Transfer", type: "debit", amount: 350.00, balance: 304102.40, reference: "ZEL-20260621", status: "completed" },
      { id: "chk-010", date: "2026-06-18", description: "POS Purchase - Shell Gas Station", category: "Auto", type: "debit", amount: 71.32, balance: 304452.40, reference: "POS-20260618B", status: "completed" },
      { id: "chk-011", date: "2026-06-15", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 304523.72, reference: "DD-20260615", status: "completed" },
      { id: "chk-012", date: "2026-06-12", description: "Online Transfer to Savings", category: "Transfer", type: "debit", amount: 1000.00, balance: 297723.72, reference: "TRF-20260612", status: "completed" },
      { id: "chk-013", date: "2026-06-10", description: "Bill Pay - Mortgage Payment", category: "Housing", type: "debit", amount: 2150.00, balance: 298723.72, reference: "BP-20260610", status: "completed" },
      { id: "chk-014", date: "2026-06-07", description: "ACH Debit - Hulu Subscription", category: "Entertainment", type: "debit", amount: 17.99, balance: 300873.72, reference: "ACH-20260607", status: "completed" },
      { id: "chk-015", date: "2026-06-04", description: "POS Purchase - Target", category: "Shopping", type: "debit", amount: 189.34, balance: 300891.71, reference: "POS-20260604C", status: "completed" },
      { id: "chk-016", date: "2026-05-31", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 301081.05, reference: "DD-20260531", status: "completed" },
      { id: "chk-017", date: "2026-05-28", description: "POS Purchase - BJ's Wholesale", category: "Groceries", type: "debit", amount: 423.12, balance: 294281.05, reference: "POS-20260528D", status: "completed" },
      { id: "chk-018", date: "2026-05-25", description: "ACH Debit - Spotify Premium", category: "Entertainment", type: "debit", amount: 15.99, balance: 294704.17, reference: "ACH-20260525", status: "completed" },
      { id: "chk-019", date: "2026-05-22", description: "Zelle Payment Sent - Jamie L.", category: "Transfer", type: "debit", amount: 275.00, balance: 294720.16, reference: "ZEL-20260522", status: "completed" },
      { id: "chk-020", date: "2026-05-19", description: "POS Purchase - CVS Pharmacy", category: "Health", type: "debit", amount: 68.44, balance: 294995.16, reference: "POS-20260519E", status: "completed" },
      { id: "chk-021", date: "2026-05-15", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 295063.60, reference: "DD-20260515", status: "completed" },
      { id: "chk-022", date: "2026-05-12", description: "Bill Pay - Mortgage Payment", category: "Housing", type: "debit", amount: 2150.00, balance: 288263.60, reference: "BP-20260512", status: "completed" },
      { id: "chk-023", date: "2026-05-09", description: "ACH Debit - Netflix Subscription", category: "Entertainment", type: "debit", amount: 22.99, balance: 290413.60, reference: "ACH-20260509", status: "completed" },
      { id: "chk-024", date: "2026-05-06", description: "POS Purchase - Trader Joe's", category: "Groceries", type: "debit", amount: 167.88, balance: 290436.59, reference: "POS-20260506F", status: "completed" },
      { id: "chk-025", date: "2026-05-02", description: "Wire Transfer Received - Contract Payment", category: "Income", type: "credit", amount: 8500.00, balance: 290604.47, reference: "WIR-20260502", status: "completed" },
      { id: "chk-026", date: "2026-04-30", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 282104.47, reference: "DD-20260430", status: "completed" },
      { id: "chk-027", date: "2026-04-27", description: "Bill Pay - ConEd Electric", category: "Utilities", type: "debit", amount: 156.75, balance: 275304.47, reference: "BP-20260427", status: "completed" },
      { id: "chk-028", date: "2026-04-24", description: "ACH Debit - Gym Membership", category: "Health", type: "debit", amount: 55.00, balance: 275461.22, reference: "ACH-20260424", status: "completed" },
      { id: "chk-029", date: "2026-04-21", description: "POS Purchase - Home Depot", category: "Home", type: "debit", amount: 534.90, balance: 275516.22, reference: "POS-20260421G", status: "completed" },
      { id: "chk-030", date: "2026-04-18", description: "Zelle Payment Received - Sandra P.", category: "Transfer", type: "credit", amount: 800.00, balance: 276051.12, reference: "ZEL-20260418", status: "completed" },
      { id: "chk-031", date: "2026-04-15", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 275251.12, reference: "DD-20260415", status: "completed" },
      { id: "chk-032", date: "2026-04-12", description: "Bill Pay - Mortgage Payment", category: "Housing", type: "debit", amount: 2150.00, balance: 268451.12, reference: "BP-20260412", status: "completed" },
      { id: "chk-033", date: "2026-04-09", description: "POS Purchase - Whole Foods Market", category: "Groceries", type: "debit", amount: 198.23, balance: 270601.12, reference: "POS-20260409H", status: "completed" },
      { id: "chk-034", date: "2026-04-06", description: "ACH Debit - Geico Auto Insurance", category: "Insurance", type: "debit", amount: 312.00, balance: 270799.35, reference: "ACH-20260406", status: "completed" },
      { id: "chk-035", date: "2026-04-02", description: "POS Purchase - Chevron Gas", category: "Auto", type: "debit", amount: 58.91, balance: 271111.35, reference: "POS-20260402I", status: "completed" },
      { id: "chk-036", date: "2026-03-31", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 271170.26, reference: "DD-20260331", status: "completed" },
      { id: "chk-037", date: "2026-03-28", description: "POS Purchase - Amazon.com", category: "Shopping", type: "debit", amount: 234.56, balance: 264370.26, reference: "POS-20260328J", status: "completed" },
      { id: "chk-038", date: "2026-03-25", description: "ACH Debit - Verizon Wireless", category: "Utilities", type: "debit", amount: 182.00, balance: 264604.82, reference: "ACH-20260325", status: "completed" },
      { id: "chk-039", date: "2026-03-22", description: "Online Transfer to Savings", category: "Transfer", type: "debit", amount: 1500.00, balance: 264786.82, reference: "TRF-20260322", status: "completed" },
      { id: "chk-040", date: "2026-03-19", description: "POS Purchase - Costco Wholesale", category: "Groceries", type: "debit", amount: 387.44, balance: 266286.82, reference: "POS-20260319K", status: "completed" },
      { id: "chk-041", date: "2026-03-15", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 266674.26, reference: "DD-20260315", status: "completed" },
      { id: "chk-042", date: "2026-03-12", description: "Bill Pay - Mortgage Payment", category: "Housing", type: "debit", amount: 2150.00, balance: 259874.26, reference: "BP-20260312", status: "completed" },
      { id: "chk-043", date: "2026-03-09", description: "ACH Debit - ConEd Electric", category: "Utilities", type: "debit", amount: 201.30, balance: 262024.26, reference: "ACH-20260309", status: "completed" },
      { id: "chk-044", date: "2026-03-05", description: "Check Deposit #3298", category: "Income", type: "credit", amount: 1800.00, balance: 262225.56, reference: "CHK-20260305", status: "completed" },
      { id: "chk-045", date: "2026-03-02", description: "POS Purchase - Target", category: "Shopping", type: "debit", amount: 145.67, balance: 260425.56, reference: "POS-20260302L", status: "completed" },
      { id: "chk-046", date: "2026-02-27", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 260571.23, reference: "DD-20260227", status: "completed" },
      { id: "chk-047", date: "2026-02-24", description: "POS Purchase - Trader Joe's", category: "Groceries", type: "debit", amount: 178.90, balance: 253771.23, reference: "POS-20260224M", status: "completed" },
      { id: "chk-048", date: "2026-02-21", description: "ACH Debit - Gym Membership", category: "Health", type: "debit", amount: 55.00, balance: 253950.13, reference: "ACH-20260221", status: "completed" },
      { id: "chk-049", date: "2026-02-18", description: "POS Purchase - Shell Gas Station", category: "Auto", type: "debit", amount: 67.25, balance: 254005.13, reference: "POS-20260218N", status: "completed" },
      { id: "chk-050", date: "2026-02-15", description: "Bill Pay - Mortgage Payment", category: "Housing", type: "debit", amount: 2150.00, balance: 254072.38, reference: "BP-20260215", status: "completed" },
      { id: "chk-051", date: "2026-02-13", description: "Direct Deposit - Payroll", category: "Income", type: "credit", amount: 6800.00, balance: 256222.38, reference: "DD-20260213", status: "completed" },
      { id: "chk-052", date: "2026-02-10", description: "Zelle Payment Sent - Keisha M.", category: "Transfer", type: "debit", amount: 425.00, balance: 249422.38, reference: "ZEL-20260210", status: "completed" },
      { id: "chk-053", date: "2026-02-07", description: "POS Purchase - Whole Foods Market", category: "Groceries", type: "debit", amount: 223.45, balance: 249847.38, reference: "POS-20260207O", status: "completed" },
      { id: "chk-054", date: "2026-02-04", description: "ACH Debit - Netflix Subscription", category: "Entertainment", type: "debit", amount: 22.99, balance: 250070.83, reference: "ACH-20260204", status: "completed" },
      { id: "chk-055", date: "2026-02-01", description: "Wire Transfer Received - Freelance Payment", category: "Income", type: "credit", amount: 4200.00, balance: 250093.82, reference: "WIR-20260201", status: "completed" },
    ],
  },
  {
    id: "business",
    name: "Business Checking Account",
    type: "business",
    number: "****7841",
    balance: 72650.00,
    availableBalance: 72650.00,
    transactions: [
      { id: "bus-001", date: "2026-07-15", description: "Payment Received - Invoice #INV-5214", category: "Revenue", type: "credit", amount: 3200.00, balance: 72650.00, reference: "PMT-20260715", status: "completed" },
      { id: "bus-002", date: "2026-07-12", description: "Office Supply Purchase - Staples", category: "Supplies", type: "debit", amount: 67.45, balance: 69450.00, reference: "POS-20260712", status: "completed" },
      { id: "bus-003", date: "2026-07-09", description: "ACH Debit - QuickBooks Subscription", category: "Technology", type: "debit", amount: 45.00, balance: 69517.45, reference: "ACH-20260709", status: "completed" },
      { id: "bus-004", date: "2026-07-06", description: "Payment Received - Invoice #INV-5198", category: "Revenue", type: "credit", amount: 1850.00, balance: 69562.45, reference: "PMT-20260706", status: "completed" },
      { id: "bus-005", date: "2026-07-03", description: "POS Purchase - FedEx Shipping", category: "Shipping", type: "debit", amount: 34.80, balance: 67712.45, reference: "POS-20260703", status: "completed" },
      { id: "bus-006", date: "2026-06-30", description: "Payment Received - Invoice #INV-5180", category: "Revenue", type: "credit", amount: 2750.00, balance: 67747.25, reference: "PMT-20260630", status: "completed" },
      { id: "bus-007", date: "2026-06-27", description: "ACH Debit - Business Insurance Premium", category: "Insurance", type: "debit", amount: 125.00, balance: 64997.25, reference: "ACH-20260627", status: "completed" },
      { id: "bus-008", date: "2026-06-24", description: "Payment Received - Invoice #INV-5162", category: "Revenue", type: "credit", amount: 1100.00, balance: 65122.25, reference: "PMT-20260624", status: "completed" },
      { id: "bus-009", date: "2026-06-21", description: "Utility Payment - Office Electric", category: "Utilities", type: "debit", amount: 89.50, balance: 64022.25, reference: "BP-20260621", status: "completed" },
      { id: "bus-010", date: "2026-06-18", description: "POS Purchase - Office Depot", category: "Supplies", type: "debit", amount: 42.15, balance: 64111.75, reference: "POS-20260618", status: "completed" },
      { id: "bus-011", date: "2026-06-15", description: "Payment Received - Invoice #INV-5144", category: "Revenue", type: "credit", amount: 4500.00, balance: 64153.90, reference: "PMT-20260615", status: "completed" },
      { id: "bus-012", date: "2026-06-12", description: "ACH Debit - Google Workspace", category: "Technology", type: "debit", amount: 18.00, balance: 59653.90, reference: "ACH-20260612", status: "completed" },
      { id: "bus-013", date: "2026-06-09", description: "POS Purchase - USPS Shipping", category: "Shipping", type: "debit", amount: 29.90, balance: 59671.90, reference: "POS-20260609", status: "completed" },
      { id: "bus-014", date: "2026-06-06", description: "Payment Received - Invoice #INV-5126", category: "Revenue", type: "credit", amount: 2300.00, balance: 59701.80, reference: "PMT-20260606", status: "completed" },
      { id: "bus-015", date: "2026-06-03", description: "ACH Debit - Business Insurance Premium", category: "Insurance", type: "debit", amount: 125.00, balance: 57401.80, reference: "ACH-20260603", status: "completed" },
      { id: "bus-016", date: "2026-05-31", description: "Payment Received - Invoice #INV-5108", category: "Revenue", type: "credit", amount: 1650.00, balance: 57526.80, reference: "PMT-20260531", status: "completed" },
      { id: "bus-017", date: "2026-05-28", description: "POS Purchase - Staples", category: "Supplies", type: "debit", amount: 78.30, balance: 55876.80, reference: "POS-20260528", status: "completed" },
      { id: "bus-018", date: "2026-05-25", description: "Payment Received - Invoice #INV-5090", category: "Revenue", type: "credit", amount: 3100.00, balance: 55955.10, reference: "PMT-20260525", status: "completed" },
      { id: "bus-019", date: "2026-05-22", description: "Utility Payment - Office Electric", category: "Utilities", type: "debit", amount: 92.10, balance: 52855.10, reference: "BP-20260522", status: "completed" },
      { id: "bus-020", date: "2026-05-19", description: "ACH Debit - QuickBooks Subscription", category: "Technology", type: "debit", amount: 45.00, balance: 52947.20, reference: "ACH-20260519", status: "completed" },
      { id: "bus-021", date: "2026-05-15", description: "Payment Received - Invoice #INV-5072", category: "Revenue", type: "credit", amount: 2450.00, balance: 52992.20, reference: "PMT-20260515", status: "completed" },
      { id: "bus-022", date: "2026-05-12", description: "POS Purchase - Office Depot", category: "Supplies", type: "debit", amount: 63.40, balance: 50542.20, reference: "POS-20260512", status: "completed" },
      { id: "bus-023", date: "2026-05-09", description: "Payment Received - Invoice #INV-5054", category: "Revenue", type: "credit", amount: 1900.00, balance: 50605.60, reference: "PMT-20260509", status: "completed" },
      { id: "bus-024", date: "2026-05-06", description: "Utility Payment - Office Electric", category: "Utilities", type: "debit", amount: 88.20, balance: 48705.60, reference: "BP-20260506", status: "completed" },
      { id: "bus-025", date: "2026-05-03", description: "POS Purchase - FedEx Shipping", category: "Shipping", type: "debit", amount: 37.80, balance: 48793.80, reference: "POS-20260503", status: "completed" },
      { id: "bus-026", date: "2026-04-30", description: "Payment Received - Invoice #INV-5036", category: "Revenue", type: "credit", amount: 5000.00, balance: 48831.60, reference: "PMT-20260430", status: "completed" },
      { id: "bus-027", date: "2026-04-27", description: "ACH Debit - Business Insurance Premium", category: "Insurance", type: "debit", amount: 125.00, balance: 43831.60, reference: "ACH-20260427", status: "completed" },
      { id: "bus-028", date: "2026-04-24", description: "Payment Received - Invoice #INV-5018", category: "Revenue", type: "credit", amount: 2800.00, balance: 43956.60, reference: "PMT-20260424", status: "completed" },
      { id: "bus-029", date: "2026-04-21", description: "POS Purchase - Staples", category: "Supplies", type: "debit", amount: 52.60, balance: 41156.60, reference: "POS-20260421", status: "completed" },
      { id: "bus-030", date: "2026-04-18", description: "Opening Transfer - Initial Deposit", category: "Transfer", type: "credit", amount: 41209.20, balance: 41209.20, reference: "OPN-20260418", status: "completed" },
    ],
  },
  {
    id: "credit",
    name: "Credit Account",
    type: "credit",
    number: "****9371",
    balance: 0,
    availableBalance: 50000.00,
    creditScore: 780,
    transactions: [
      { id: "crd-001", date: "2026-07-15", description: "Payment Received - Thank You", category: "Payment", type: "credit", amount: 2341.80, balance: 0.00, reference: "PMT-20260715", status: "completed" },
      { id: "crd-002", date: "2026-07-12", description: "Amazon.com - Online Purchase", category: "Shopping", type: "debit", amount: 289.45, balance: 2341.80, reference: "POS-20260712A", status: "completed" },
      { id: "crd-003", date: "2026-07-09", description: "Cheesecake Factory - Dinner", category: "Dining", type: "debit", amount: 94.20, balance: 2052.35, reference: "POS-20260709B", status: "completed" },
      { id: "crd-004", date: "2026-07-06", description: "Delta Airlines - Flight Booking", category: "Travel", type: "debit", amount: 512.00, balance: 1958.15, reference: "POS-20260706C", status: "completed" },
      { id: "crd-005", date: "2026-07-03", description: "Best Buy - Electronics", category: "Shopping", type: "debit", amount: 334.75, balance: 1446.15, reference: "POS-20260703D", status: "completed" },
      { id: "crd-006", date: "2026-06-30", description: "Marriott Hotels - Reservation", category: "Travel", type: "debit", amount: 487.30, balance: 1111.40, reference: "POS-20260630E", status: "completed" },
      { id: "crd-007", date: "2026-06-27", description: "Costco - Wholesale Purchase", category: "Shopping", type: "debit", amount: 398.60, balance: 624.10, reference: "POS-20260627F", status: "completed" },
      { id: "crd-008", date: "2026-06-24", description: "Nobu Restaurant - Dining", category: "Dining", type: "debit", amount: 225.50, balance: 225.50, reference: "POS-20260624G", status: "completed" },
      { id: "crd-009", date: "2026-06-21", description: "Payment Received - Thank You", category: "Payment", type: "credit", amount: 3100.00, balance: 0.00, reference: "PMT-20260621", status: "completed" },
      { id: "crd-010", date: "2026-06-18", description: "Apple Store - MacBook Accessory", category: "Shopping", type: "debit", amount: 199.00, balance: 3100.00, reference: "POS-20260618H", status: "completed" },
      { id: "crd-011", date: "2026-06-15", description: "Nordstrom - Clothing", category: "Shopping", type: "debit", amount: 512.45, balance: 2901.00, reference: "POS-20260615I", status: "completed" },
      { id: "crd-012", date: "2026-06-12", description: "Southwest Airlines - Flight", category: "Travel", type: "debit", amount: 328.00, balance: 2388.55, reference: "POS-20260612J", status: "completed" },
      { id: "crd-013", date: "2026-06-09", description: "The Capital Grille - Dining", category: "Dining", type: "debit", amount: 187.30, balance: 2060.55, reference: "POS-20260609K", status: "completed" },
      { id: "crd-014", date: "2026-06-06", description: "Home Depot - Home Improvement", category: "Home", type: "debit", amount: 734.50, balance: 1873.25, reference: "POS-20260606L", status: "completed" },
      { id: "crd-015", date: "2026-06-03", description: "Amazon.com - Various Items", category: "Shopping", type: "debit", amount: 312.75, balance: 1138.75, reference: "POS-20260603M", status: "completed" },
      { id: "crd-016", date: "2026-05-31", description: "Payment Received - Thank You", category: "Payment", type: "credit", amount: 2850.00, balance: 826.00, reference: "PMT-20260531", status: "completed" },
      { id: "crd-017", date: "2026-05-28", description: "Hilton Hotels - Business Stay", category: "Travel", type: "debit", amount: 489.20, balance: 3676.00, reference: "POS-20260528N", status: "completed" },
      { id: "crd-018", date: "2026-05-25", description: "Whole Foods - Grocery Run", category: "Groceries", type: "debit", amount: 167.40, balance: 3186.80, reference: "POS-20260525O", status: "completed" },
      { id: "crd-019", date: "2026-05-22", description: "Walmart.com - Online Order", category: "Shopping", type: "debit", amount: 214.50, balance: 3019.40, reference: "POS-20260522P", status: "completed" },
      { id: "crd-020", date: "2026-05-19", description: "Uber Eats - Food Delivery", category: "Dining", type: "debit", amount: 52.30, balance: 2804.90, reference: "POS-20260519Q", status: "completed" },
      { id: "crd-021", date: "2026-05-15", description: "Payment Received - Thank You", category: "Payment", type: "credit", amount: 3400.00, balance: 2752.60, reference: "PMT-20260515", status: "completed" },
      { id: "crd-022", date: "2026-05-12", description: "Apple Store - iPad Purchase", category: "Shopping", type: "debit", amount: 849.00, balance: 6152.60, reference: "POS-20260512R", status: "completed" },
      { id: "crd-023", date: "2026-05-09", description: "American Airlines - Flight", category: "Travel", type: "debit", amount: 678.90, balance: 5303.60, reference: "POS-20260509S", status: "completed" },
      { id: "crd-024", date: "2026-05-06", description: "Sephora - Beauty Products", category: "Shopping", type: "debit", amount: 189.75, balance: 4624.70, reference: "POS-20260506T", status: "completed" },
      { id: "crd-025", date: "2026-05-03", description: "Shake Shack - Lunch", category: "Dining", type: "debit", amount: 34.50, balance: 4434.95, reference: "POS-20260503U", status: "completed" },
      { id: "crd-026", date: "2026-04-30", description: "Payment Received - Thank You", category: "Payment", type: "credit", amount: 4500.00, balance: 4400.45, reference: "PMT-20260430", status: "completed" },
      { id: "crd-027", date: "2026-04-27", description: "Macy's - Spring Clothing", category: "Shopping", type: "debit", amount: 423.80, balance: 8900.45, reference: "POS-20260427V", status: "completed" },
      { id: "crd-028", date: "2026-04-24", description: "JetBlue Airways - Flight", category: "Travel", type: "debit", amount: 534.60, balance: 8476.65, reference: "POS-20260424W", status: "completed" },
      { id: "crd-029", date: "2026-04-21", description: "Outback Steakhouse - Dinner", category: "Dining", type: "debit", amount: 112.40, balance: 7942.05, reference: "POS-20260421X", status: "completed" },
      { id: "crd-030", date: "2026-04-18", description: "Lowe's - Garden Supplies", category: "Home", type: "debit", amount: 267.30, balance: 7829.65, reference: "POS-20260418Y", status: "completed" },
    ],
  },
  {
    id: "savings",
    name: "(***6284) Savings Account",
    type: "savings",
    number: "****6284",
    balance: 225423.00,
    availableBalance: 225423.00,
    transactions: [
      { id: "sav-001", date: "2026-07-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 15000.00, balance: 225423.00, reference: "TRF-20260715S", status: "completed" },
      { id: "sav-002", date: "2026-06-30", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 56.25, balance: 210423.00, reference: "INT-20260630", status: "completed" },
      { id: "sav-003", date: "2026-06-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 5000.00, balance: 210366.75, reference: "TRF-20260615S", status: "completed" },
      { id: "sav-004", date: "2026-05-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 51.55, balance: 205366.75, reference: "INT-20260531", status: "completed" },
      { id: "sav-005", date: "2026-05-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 3000.00, balance: 205315.20, reference: "TRF-20260515S", status: "completed" },
      { id: "sav-006", date: "2026-04-30", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 50.70, balance: 202315.20, reference: "INT-20260430", status: "completed" },
      { id: "sav-007", date: "2026-04-10", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 2500.00, balance: 202264.50, reference: "TRF-20260410S", status: "completed" },
      { id: "sav-008", date: "2026-03-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 49.95, balance: 199764.50, reference: "INT-20260331", status: "completed" },
      { id: "sav-009", date: "2026-03-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 8000.00, balance: 199714.55, reference: "TRF-20260315S", status: "completed" },
      { id: "sav-010", date: "2026-02-28", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 47.95, balance: 191714.55, reference: "INT-20260228", status: "completed" },
      { id: "sav-011", date: "2026-02-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 4000.00, balance: 191666.60, reference: "TRF-20260215S", status: "completed" },
      { id: "sav-012", date: "2026-01-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 46.95, balance: 187666.60, reference: "INT-20260131", status: "completed" },
      { id: "sav-013", date: "2026-01-15", description: "Withdrawal to Checking", category: "Transfer", type: "debit", amount: 5000.00, balance: 187619.65, reference: "TRF-20260115S", status: "completed" },
      { id: "sav-014", date: "2025-12-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 48.20, balance: 192619.65, reference: "INT-20251231", status: "completed" },
      { id: "sav-015", date: "2025-12-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 6000.00, balance: 192571.45, reference: "TRF-20251215S", status: "completed" },
      { id: "sav-016", date: "2025-11-30", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 46.65, balance: 186571.45, reference: "INT-20251130", status: "completed" },
      { id: "sav-017", date: "2025-11-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 3500.00, balance: 186524.80, reference: "TRF-20251115S", status: "completed" },
      { id: "sav-018", date: "2025-10-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 45.80, balance: 183024.80, reference: "INT-20251031", status: "completed" },
      { id: "sav-019", date: "2025-10-15", description: "Withdrawal to Checking", category: "Transfer", type: "debit", amount: 2000.00, balance: 182979.00, reference: "TRF-20251015S", status: "completed" },
      { id: "sav-020", date: "2025-09-30", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 46.25, balance: 184979.00, reference: "INT-20250930", status: "completed" },
      { id: "sav-021", date: "2025-09-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 5000.00, balance: 184932.75, reference: "TRF-20250915S", status: "completed" },
      { id: "sav-022", date: "2025-08-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 45.00, balance: 179932.75, reference: "INT-20250831", status: "completed" },
      { id: "sav-023", date: "2025-08-15", description: "Transfer from Checking", category: "Transfer", type: "credit", amount: 4000.00, balance: 179887.75, reference: "TRF-20250815S", status: "completed" },
      { id: "sav-024", date: "2025-07-31", description: "Interest Payment - Monthly", category: "Interest", type: "credit", amount: 43.95, balance: 175887.75, reference: "INT-20250731", status: "completed" },
      { id: "sav-025", date: "2025-07-15", description: "Transfer from Checking - Initial Savings Deposit", category: "Transfer", type: "credit", amount: 175843.80, balance: 175843.80, reference: "TRF-20250715S", status: "completed" },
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
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
