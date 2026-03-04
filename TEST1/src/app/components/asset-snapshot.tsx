import { useState, useRef, useEffect } from "react";
import { formatWon } from "./format";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Check,
  X,
} from "lucide-react";

interface AssetSnapshotProps {
  beforePayday: number;
  afterPayday: number;
  beforeDate: string;
  afterDate: string;
  prevBeforePayday: number | null;
  onUpdateField: (field: "beforePayday" | "afterPayday", value: number) => void;
}

function EditableCard({
  label,
  sublabel,
  value,
  color,
  onSave,
}: {
  label: string;
  sublabel?: string;
  value: number;
  color: string;
  onSave: (v: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpen = () => {
    setDraft(value === 0 ? "" : String(value));
    setEditing(true);
  };

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleSave = () => {
    const parsed = parseInt(draft.replace(/[^0-9-]/g, ""), 10);
    onSave(isNaN(parsed) ? 0 : parsed);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") setEditing(false);
  };

  if (editing) {
    return (
      <div className="bg-blue-50/50 rounded-xl p-3.5 space-y-2 border border-blue-100">
        <p className="text-muted-foreground text-[12px]">{label}</p>
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="0"
          className="w-full rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-[15px] font-[600] outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
        />
        <div className="flex gap-1.5">
          <button
            onClick={() => setEditing(false)}
            className="flex-1 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-500 text-[11px] flex items-center justify-center"
          >
            <X className="w-3 h-3" />
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] flex items-center justify-center"
          >
            <Check className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleOpen}
      className="bg-gray-50 rounded-xl p-3.5 cursor-pointer hover:bg-gray-100/70 active:bg-gray-100 transition-colors"
    >
      <p className="text-muted-foreground text-[12px]">{label}</p>
      {sublabel && <p className="text-muted-foreground text-[10px]">{sublabel}</p>}
      <p className={`text-[17px] font-[600] mt-1.5 ${color} break-all`}>
        {formatWon(value)}
      </p>
    </div>
  );
}

export function AssetSnapshot({
  beforePayday,
  afterPayday,
  beforeDate,
  afterDate,
  prevBeforePayday,
  onUpdateField,
}: AssetSnapshotProps) {
  const hasChange = prevBeforePayday !== null;
  const change = hasChange ? beforePayday - prevBeforePayday : 0;
  const isPositive = change > 0;
  const isNegative = change < 0;

  return (
    <div className="px-4 space-y-3">
      <h3 className="text-foreground">Asset Snapshot</h3>

      <div className="grid grid-cols-2 gap-2">
        <EditableCard
          label="Before Payday"
          sublabel={beforeDate}
          value={beforePayday}
          color="text-emerald-700"
          onSave={(v) => onUpdateField("beforePayday", v)}
        />
        <EditableCard
          label="After Payday"
          sublabel={afterDate}
          value={afterPayday}
          color="text-foreground"
          onSave={(v) => onUpdateField("afterPayday", v)}
        />
      </div>

      {/* Asset Change */}
      <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-[13px]">
            Asset Change{" "}
            <span className="text-[11px] text-muted-foreground/70">vs last month</span>
          </p>
          {hasChange ? (
            <p
              className={`text-[20px] font-[600] mt-1 ${
                isPositive ? "text-emerald-600" : isNegative ? "text-red-500" : "text-foreground"
              }`}
            >
              {isPositive ? "+" : ""}
              {formatWon(change)}
            </p>
          ) : (
            <p className="text-[15px] text-muted-foreground mt-1">No previous data</p>
          )}
        </div>
        {hasChange && (
          <div
            className={`flex items-center gap-1 text-[13px] ${
              isPositive ? "text-emerald-600" : isNegative ? "text-red-500" : "text-muted-foreground"
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : isNegative ? (
              <TrendingDown className="w-4 h-4" />
            ) : (
              <Minus className="w-4 h-4" />
            )}
            <span>{isPositive ? "Up" : isNegative ? "Down" : "No change"}</span>
          </div>
        )}
      </div>
    </div>
  );
}
