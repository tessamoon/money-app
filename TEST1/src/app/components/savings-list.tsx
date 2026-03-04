import { useState } from "react";
import { Plus, Trash2, Check, X, PiggyBank } from "lucide-react";
import { SavingsItem } from "./types";
import { formatWon } from "./format";
import { InlineAddForm } from "./inline-add-form";

const SAVINGS_TYPES = [
  { value: "deposit", label: "Deposit" },
  { value: "savings account", label: "Savings Account" },
  { value: "installment savings", label: "Installment Savings" },
  { value: "CMA", label: "CMA" },
  { value: "other", label: "Other" },
];

interface SavingsListProps {
  savingsItems: SavingsItem[];
  onAdd: (item: SavingsItem) => void;
  onRemove: (id: string) => void;
  onUpdate: (item: SavingsItem) => void;
}

export function SavingsList({ savingsItems, onAdd, onRemove, onUpdate }: SavingsListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState({ name: "", type: "", amount: 0 });
  const total = savingsItems.reduce((sum, s) => sum + s.amount, 0);

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-[13px] outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors";

  const startEdit = (item: SavingsItem) => {
    setEditingId(item.id);
    setEditValues({ name: item.name, type: item.type, amount: item.amount });
  };

  const saveEdit = (id: string) => {
    if (editValues.name.trim()) {
      onUpdate({ id, ...editValues });
    }
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  return (
    <div className="px-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
            <PiggyBank className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <h3 className="text-foreground">Savings</h3>
          <button
            onClick={() => setShowForm(true)}
            className="w-5.5 h-5.5 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
        <span className="text-muted-foreground text-[13px]">
          {savingsItems.length} items · {formatWon(total)}
        </span>
      </div>

      {savingsItems.length > 0 && (
        <div className="rounded-xl border border-gray-100 divide-y divide-gray-50 overflow-hidden">
          {savingsItems.map((item) =>
            editingId === item.id ? (
              <div key={item.id} className="px-4 py-3.5 space-y-2.5 bg-gray-50/60">
                <input
                  value={editValues.name}
                  onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                  className={inputClass}
                  placeholder="Name"
                  autoFocus
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={editValues.type}
                    onChange={(e) => setEditValues({ ...editValues, type: e.target.value })}
                    className={inputClass}
                  >
                    {SAVINGS_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={editValues.amount || ""}
                    onChange={(e) => setEditValues({ ...editValues, amount: Number(e.target.value.replace(/[^0-9]/g, "")) })}
                    className={inputClass}
                    placeholder="Amount"
                  />
                </div>
                <div className="flex gap-2 pt-0.5">
                  <button
                    onClick={cancelEdit}
                    className="flex-1 py-2 rounded-lg bg-white border border-gray-200 text-gray-500 text-[12px] flex items-center justify-center gap-1 active:bg-gray-50"
                  >
                    <X className="w-3 h-3" /> Cancel
                  </button>
                  <button
                    onClick={() => saveEdit(item.id)}
                    className="flex-1 py-2 rounded-lg bg-blue-600 text-white text-[12px] flex items-center justify-center gap-1 active:bg-blue-700"
                  >
                    <Check className="w-3 h-3" /> Save
                  </button>
                  <button
                    onClick={() => { onRemove(item.id); setEditingId(null); }}
                    className="py-2 px-3 rounded-lg border border-red-100 text-red-400 text-[12px] flex items-center justify-center hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                key={item.id}
                onClick={() => startEdit(item)}
                className="flex items-center justify-between px-4 py-3.5 bg-white cursor-pointer hover:bg-gray-50/50 active:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-[14px] text-foreground">{item.name}</p>
                  <p className="text-muted-foreground text-[11px] mt-0.5">{item.type}</p>
                </div>
                <span className="font-[500] text-[14px] text-foreground">{formatWon(item.amount)}</span>
              </div>
            )
          )}
        </div>
      )}

      {showForm && (
        <InlineAddForm
          fields={[
            { key: "name", type: "text", placeholder: "Name (e.g. Emergency Fund)" },
            { key: "type", type: "select", label: "Type", options: SAVINGS_TYPES },
            { key: "amount", type: "number", placeholder: "Amount (₩)", label: "Amount" },
          ]}
          onSave={(values) => {
            onAdd({
              id: `s${Date.now()}`,
              name: String(values.name),
              type: String(values.type),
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
