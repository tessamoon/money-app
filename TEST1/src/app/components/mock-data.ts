import { MonthlyRecord } from "./types";

export const mockData: MonthlyRecord[] = [
  {
    month: "2026-01",
    payday: 26,
    salary: 3000000,
    beforePayday: 12500000,
    afterPayday: 15500000,
    beforeDate: "01/25",
    afterDate: "01/26",
    allocations: [
      { id: "a1", name: "Savings", amount: 1000000 },
      { id: "a2", name: "Investment", amount: 600000 },
      { id: "a3", name: "Insurance", amount: 200000 },
    ],
    savingsItems: [
      { id: "s1", name: "Emergency Fund", type: "deposit", amount: 500000 },
      { id: "s2", name: "Travel Fund", type: "savings account", amount: 300000 },
      { id: "s3", name: "Housing Fund", type: "installment savings", amount: 200000 },
    ],
    investments: [
      { id: "i1", name: "KODEX 200", type: "ETF", amount: 200000 },
      { id: "i2", name: "Apple", type: "stock", amount: 150000 },
      { id: "i3", name: "Bitcoin", type: "crypto", amount: 100000 },
      { id: "i4", name: "National Pension", type: "pension fund", amount: 150000 },
    ],
  },
  {
    month: "2026-02",
    payday: 26,
    salary: 3000000,
    beforePayday: 13800000,
    afterPayday: 16800000,
    beforeDate: "02/25",
    afterDate: "02/26",
    allocations: [
      { id: "a1", name: "Savings", amount: 1000000 },
      { id: "a2", name: "Investment", amount: 700000 },
      { id: "a3", name: "Insurance", amount: 200000 },
    ],
    savingsItems: [
      { id: "s1", name: "Emergency Fund", type: "deposit", amount: 500000 },
      { id: "s2", name: "Travel Fund", type: "savings account", amount: 300000 },
      { id: "s3", name: "Housing Fund", type: "installment savings", amount: 200000 },
    ],
    investments: [
      { id: "i1", name: "KODEX 200", type: "ETF", amount: 250000 },
      { id: "i2", name: "Apple", type: "stock", amount: 200000 },
      { id: "i3", name: "Bitcoin", type: "crypto", amount: 100000 },
      { id: "i4", name: "National Pension", type: "pension fund", amount: 150000 },
    ],
  },
  {
    month: "2026-03",
    payday: 26,
    salary: 3000000,
    beforePayday: 15200000,
    afterPayday: 18200000,
    beforeDate: "03/25",
    afterDate: "03/26",
    allocations: [
      { id: "a1", name: "Savings", amount: 1000000 },
      { id: "a2", name: "Investment", amount: 800000 },
      { id: "a3", name: "Insurance", amount: 200000 },
    ],
    savingsItems: [
      { id: "s1", name: "Emergency Fund", type: "deposit", amount: 500000 },
      { id: "s2", name: "Travel Fund", type: "savings account", amount: 300000 },
      { id: "s3", name: "Housing Fund", type: "installment savings", amount: 200000 },
    ],
    investments: [
      { id: "i1", name: "KODEX 200", type: "ETF", amount: 300000 },
      { id: "i2", name: "Apple", type: "stock", amount: 200000 },
      { id: "i3", name: "Bitcoin", type: "crypto", amount: 150000 },
      { id: "i4", name: "National Pension", type: "pension fund", amount: 150000 },
    ],
  },
  {
    month: "2026-04",
    payday: 26,
    salary: 3000000,
    beforePayday: 16000000,
    afterPayday: 19000000,
    beforeDate: "04/25",
    afterDate: "04/26",
    allocations: [
      { id: "a1", name: "Savings", amount: 1200000 },
      { id: "a2", name: "Investment", amount: 800000 },
      { id: "a3", name: "Insurance", amount: 200000 },
    ],
    savingsItems: [
      { id: "s1", name: "Emergency Fund", type: "deposit", amount: 600000 },
      { id: "s2", name: "Travel Fund", type: "savings account", amount: 300000 },
      { id: "s3", name: "Housing Fund", type: "installment savings", amount: 300000 },
    ],
    investments: [
      { id: "i1", name: "KODEX 200", type: "ETF", amount: 300000 },
      { id: "i2", name: "Apple", type: "stock", amount: 200000 },
      { id: "i3", name: "Bitcoin", type: "crypto", amount: 150000 },
      { id: "i4", name: "National Pension", type: "pension fund", amount: 150000 },
    ],
  },
];