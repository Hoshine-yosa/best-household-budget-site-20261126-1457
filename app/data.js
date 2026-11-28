// Seed figures for the Alvarez household, November 2026.
// Income is the month's take-home pay; every transaction below is real
// household spending the family entered by hand.
export const HOUSEHOLD = { name: 'The Alvarez household', month: 'November 2026', income: 6400 };

export const CATEGORIES = {
  Housing: '#2e7d4f', Groceries: '#1f6f6b', Transport: '#b97d1e', Utilities: '#7a6aa8',
  Dining: '#b3402e', Fun: '#c26a9b', Health: '#4a7fb5', Savings: '#5d6b58',
};

export const BUDGETS = [
  { category: 'Housing', limit: 1850 }, { category: 'Groceries', limit: 720 },
  { category: 'Transport', limit: 380 }, { category: 'Utilities', limit: 310 },
  { category: 'Dining', limit: 260 }, { category: 'Fun', limit: 200 },
  { category: 'Health', limit: 180 }, { category: 'Savings', limit: 800 },
];

export const TRANSACTIONS = [
  { id: 1, date: '2026-11-02', desc: 'Monthly rent — Maple Court Apt 4B', category: 'Housing', amount: 1850 },
  { id: 2, date: '2026-11-03', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 132.40 },
  { id: 3, date: '2026-11-05', desc: 'Bus passes (2 adults)', category: 'Transport', amount: 96 },
  { id: 4, date: '2026-11-06', desc: 'Electric bill — October usage', category: 'Utilities', amount: 118.55 },
  { id: 5, date: '2026-11-07', desc: 'Pizza night with the kids', category: 'Dining', amount: 42.80 },
  { id: 6, date: '2026-11-09', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 148.20 },
  { id: 7, date: '2026-11-10', desc: 'Transfer to emergency fund', category: 'Savings', amount: 400 },
  { id: 8, date: '2026-11-11', desc: 'Petrol — family car', category: 'Transport', amount: 58.30 },
  { id: 9, date: '2026-11-13', desc: 'Cinema — Saturday matinee', category: 'Fun', amount: 38 },
  { id: 10, date: '2026-11-14', desc: 'Pharmacy — flu jabs (2)', category: 'Health', amount: 54 },
  { id: 11, date: '2026-11-16', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 121.75 },
  { id: 12, date: '2026-11-17', desc: 'Internet + mobile', category: 'Utilities', amount: 89 },
  { id: 13, date: '2026-11-19', desc: 'Lunch out — work anniversary', category: 'Dining', amount: 64.50 },
  { id: 14, date: '2026-11-21', desc: 'Kids’ swimming lessons', category: 'Fun', amount: 72 },
  { id: 15, date: '2026-11-23', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 139.90 },
  { id: 16, date: '2026-11-24', desc: 'Dentist check-up — Maya', category: 'Health', amount: 85 },
  { id: 17, date: '2026-11-25', desc: 'Transfer to holiday fund', category: 'Savings', amount: 300 },
  { id: 18, date: '2026-11-26', desc: 'Thanksgiving groceries — turkey & trimmings', category: 'Groceries', amount: 96.40 },
  { id: 19, date: '2026-10-28', desc: 'GreenMart weekly shop', category: 'Groceries', amount: 128.60 },
  { id: 20, date: '2026-10-30', desc: 'Petrol — family car', category: 'Transport', amount: 52.10 },
];

export const GOALS = [
  { id: 1, name: 'Emergency fund — 3 months of rent', saved: 4200, target: 5550 },
  { id: 2, name: 'Summer holiday — Lake District cottage', saved: 950, target: 1800 },
  { id: 3, name: 'New bikes for the kids', saved: 210, target: 480 },
];

export const BILLS = [
  { id: 1, name: 'Rent — Maple Court Apt 4B', amount: 1850, due: 'Nov 2', paid: true },
  { id: 2, name: 'Electric — City Power', amount: 118.55, due: 'Nov 6', paid: true },
  { id: 3, name: 'Internet + mobile', amount: 89, due: 'Nov 17', paid: true },
  { id: 4, name: 'Water — quarterly', amount: 64.20, due: 'Nov 28', paid: false },
  { id: 5, name: 'Home insurance', amount: 42.75, due: 'Nov 30', paid: false },
  { id: 6, name: 'Swimming lessons', amount: 72, due: 'Dec 5', paid: false },
];
