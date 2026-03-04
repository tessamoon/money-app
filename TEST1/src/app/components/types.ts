export interface Investment {
  id: string;
  name: string;
  type: string;
  amount: number;
}

export interface SavingsItem {
  id: string;
  name: string;
  type: string;
  amount: number;
}

export interface AllocationItem {
  id: string;
  name: string;
  amount: number;
}

export interface MonthlyRecord {
  month: string; // "2026-03"
  payday: number;
  salary: number;
  beforePayday: number;
  afterPayday: number;
  beforeDate: string;
  afterDate: string;
  allocations: AllocationItem[];
  savingsItems: SavingsItem[];
  investments: Investment[];
}