import { useState } from "react";
import { X, CalendarPlus } from "lucide-react";
import { MonthlyRecord } from "./types";

interface AddRecordModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (record: MonthlyRecord) => void;
  existingMonths: string[];
}

export function AddRecordModal({ open, onClose, onSave, existingMonths }: AddRecordModalProps) {
  const nextMonth = (() => {
    if (existingMonths.length === 0) return "2026-03";
    const last = existingMonths[existingMonths.length - 1];
    const [y, m] = last.split("-").map(Number);
    const d = new Date(y, m);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  })();

  const [month, setMonth] = useState(nextMonth);
  const [payday, setPayday] = useState(26);
  const [salary, setSalary] = useState(3000000);
  const [beforePayday, setBeforePayday] = useState(0);
  const [afterPayday, setAfterPayday] = useState(0);

  if (!open) return null;

  const isDuplicate = existingMonths.includes(month);

  const handleSave = () => {
    if (isDuplicate) return;
    const [, m] = month.split("-").map(Number);
    const beforeDate = `${String(m).padStart(2, "0")}/${String(payday - 1).padStart(2, "0")}`;
    const afterDate = `${String(m).padStart(2, "0")}/${String(payday).padStart(2, "0")}`;

    const record: MonthlyRecord = {
      month,
      payday,
      salary,
      beforePayday,
      afterPayday,
      beforeDate,
      afterDate,
      allocations: [],
      savingsItems: [],
      investments: [],
    };
    onSave(record);
    onClose();
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-[14px] outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 focus:bg-white transition-all";
  const labelClass = "block text-[12px] text-muted-foreground mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 backdrop-blur-[2px]">
      <div className="w-full max-w-[430px] bg-white rounded-t-2xl flex flex-col max-h-[85vh] animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
              <CalendarPlus className="w-4 h-4 text-blue-600" />
            </div>
            <h3 className="text-foreground">New Month</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
            <X className="w-4.5 h-4.5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 space-y-5">
          <div>
            <label className={labelClass}>Month</label>
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className={inputClass}
            />
            {isDuplicate && (
              <p className="text-[11px] text-red-500 mt-1.5">This month already exists.</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Payday</label>
              <input
                type="text"
                inputMode="numeric"
                value={payday}
                onChange={(e) => setPayday(Number(e.target.value.replace(/[^0-9]/g, "")))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Salary (₩)</label>
              <input
                type="text"
                inputMode="numeric"
                value={salary || ""}
                onChange={(e) => setSalary(Number(e.target.value.replace(/[^0-9]/g, "")))}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[12px] text-muted-foreground font-[500]">Asset Snapshot</p>
            <div>
              <label className={labelClass}>Before Payday (₩)</label>
              <input
                type="text"
                inputMode="numeric"
                value={beforePayday || ""}
                onChange={(e) => setBeforePayday(Number(e.target.value.replace(/[^0-9]/g, "")))}
                className={inputClass}
                placeholder="0"
              />
            </div>
            <div>
              <label className={labelClass}>After Payday (₩)</label>
              <input
                type="text"
                inputMode="numeric"
                value={afterPayday || ""}
                onChange={(e) => setAfterPayday(Number(e.target.value.replace(/[^0-9]/g, "")))}
                className={inputClass}
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-50">
          <button
            onClick={handleSave}
            disabled={isDuplicate}
            className="w-full py-3 rounded-xl bg-blue-600 text-white text-[14px] font-[500] transition-colors active:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm shadow-blue-600/15"
          >
            Create Month
          </button>
        </div>
      </div>
    </div>
  );
}