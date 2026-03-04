import { useState } from "react";
import { X, Check } from "lucide-react";

interface Field {
  key: string;
  label: string;
  type: "text" | "number" | "select";
  placeholder?: string;
  options?: { value: string; label: string }[];
}

interface InlineAddFormProps {
  fields: Field[];
  onSave: (values: Record<string, string | number>) => void;
  onCancel: () => void;
}

export function InlineAddForm({ fields, onSave, onCancel }: InlineAddFormProps) {
  const [values, setValues] = useState<Record<string, string | number>>(() => {
    const init: Record<string, string | number> = {};
    fields.forEach((f) => {
      if (f.type === "number") init[f.key] = 0;
      else if (f.type === "select" && f.options?.length) init[f.key] = f.options[0].value;
      else init[f.key] = "";
    });
    return init;
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-[13px] outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors";

  const handleSave = () => {
    const hasName = fields.some(
      (f) => f.type === "text" && values[f.key] && String(values[f.key]).trim() !== ""
    );
    if (!hasName) return;
    onSave(values);
  };

  return (
    <div className="px-4 py-3.5 bg-gray-50/60 rounded-xl border border-gray-100 space-y-2.5">
      {fields.map((field) => {
        if (field.type === "select") {
          return (
            <select
              key={field.key}
              value={values[field.key]}
              onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
              className={inputClass}
            >
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          );
        }
        return (
          <input
            key={field.key}
            type={field.type === "number" ? "text" : "text"}
            inputMode={field.type === "number" ? "numeric" : undefined}
            placeholder={field.placeholder || field.label}
            value={field.type === "number" && values[field.key] === 0 ? "" : values[field.key]}
            onChange={(e) =>
              setValues({
                ...values,
                [field.key]: field.type === "number"
                  ? Number(e.target.value.replace(/[^0-9]/g, ""))
                  : e.target.value,
              })
            }
            className={inputClass}
          />
        );
      })}
      <div className="flex gap-2 pt-1">
        <button
          onClick={onCancel}
          className="flex-1 py-2 rounded-lg bg-white border border-gray-200 text-gray-500 text-[12px] flex items-center justify-center gap-1 active:bg-gray-50"
        >
          <X className="w-3 h-3" />
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex-1 py-2 rounded-lg bg-blue-600 text-white text-[12px] flex items-center justify-center gap-1 active:bg-blue-700"
        >
          <Check className="w-3 h-3" />
          Add
        </button>
      </div>
    </div>
  );
}
