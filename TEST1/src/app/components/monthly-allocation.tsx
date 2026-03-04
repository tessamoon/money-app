import { useState } from "react";
import { Plus, Trash2, Layers } from "lucide-react";
import { AllocationItem } from "./types";
import { formatWon } from "./format";
import { InlineAddForm } from "./inline-add-form";

interface MonthlyAllocationProps {
  allocations: AllocationItem[];
  onAdd: (item: AllocationItem) => void;
  onRemove: (id: string) => void;
}

export function MonthlyAllocation({ allocations, onAdd, onRemove }: MonthlyAllocationProps) {
  const [showForm, setShowForm] = useState(false);
  const total = allocations.reduce((sum, a) => sum + a.amount, 0);

  return (
    <div className="px-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
            <Layers className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <h3 className="text-foreground">Monthly Allocation</h3>
          <button
            onClick={() => setShowForm(true)}
            className="w-5.5 h-5.5 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
        <span className="text-muted-foreground text-[13px]">
          {formatWon(total)}
        </span>
      </div>

      {allocations.length > 0 && (
        <div className="rounded-xl border border-gray-100 divide-y divide-gray-50 overflow-hidden">
          {allocations.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-4 py-3.5 bg-white group">
              <span className="text-[14px] text-foreground">{item.name}</span>
              <div className="flex items-center gap-3">
                <span className="font-[500] text-[14px] text-foreground">{formatWon(item.amount)}</span>
                <button
                  onClick={() => onRemove(item.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-500 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <InlineAddForm
          fields={[
            { key: "name", type: "text", placeholder: "Name (e.g. Insurance, Loan)" },
            { key: "amount", type: "number", placeholder: "Amount (₩)", label: "Amount" },
          ]}
          onSave={(values) => {
            onAdd({
              id: `a${Date.now()}`,
              name: String(values.name),
              amount: Number(values.amount),
            });
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
