import { ChevronLeft, ChevronRight, Calendar, Banknote } from "lucide-react";
import { formatMonthYear } from "./format";

interface MonthNavigatorProps {
  month: string;
  payday: number;
  salary: number;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function MonthNavigator({
  month,
  payday,
  salary,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: MonthNavigatorProps) {
  return (
    <div className="flex items-center justify-between px-4 pt-3 pb-2">
      <button
        onClick={onPrev}
        disabled={!hasPrev}
        className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 disabled:opacity-20 active:bg-gray-100 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="text-center">
        <h2 className="text-foreground">{formatMonthYear(month)}</h2>
        <div className="flex items-center justify-center gap-3 mt-1">
          <span className="flex items-center gap-1 text-muted-foreground text-[12px]">
            <Calendar className="w-3 h-3" />
            {payday}th
          </span>
          <span className="text-gray-200">|</span>
          <span className="flex items-center gap-1 text-muted-foreground text-[12px]">
            <Banknote className="w-3 h-3" />
            ₩{salary.toLocaleString()}
          </span>
        </div>
      </div>
      <button
        onClick={onNext}
        disabled={!hasNext}
        className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 disabled:opacity-20 active:bg-gray-100 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
