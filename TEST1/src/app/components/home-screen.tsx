import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  ChevronRight as GoIcon,
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  LayoutGrid,
} from "lucide-react";
import { MonthlyRecord } from "./types";
import { formatWon } from "./format";

type MetricKey = "beforePayday" | "afterPayday" | "salary";
type ViewMode = "monthly" | "yearly";

const METRICS: { key: MetricKey; label: string; color: string; barColor: string; icon: React.ReactNode }[] = [
  { key: "beforePayday", label: "Before Payday", color: "text-emerald-700", barColor: "bg-emerald-500", icon: <ArrowDownLeft className="w-3 h-3" /> },
  { key: "afterPayday", label: "After Payday", color: "text-blue-700", barColor: "bg-blue-500", icon: <ArrowUpRight className="w-3 h-3" /> },
  { key: "salary", label: "Salary", color: "text-blue-600", barColor: "bg-blue-400", icon: <Banknote className="w-3 h-3" /> },
];

interface HomeScreenProps {
  records: MonthlyRecord[];
}

export function HomeScreen({ records }: HomeScreenProps) {
  const navigate = useNavigate();
  const [metric, setMetric] = useState<MetricKey>("afterPayday");
  const [viewMode, setViewMode] = useState<ViewMode>("monthly");

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => a.month.localeCompare(b.month)),
    [records]
  );

  const years = useMemo(() => {
    const s = new Set(sortedRecords.map((r) => r.month.slice(0, 4)));
    return Array.from(s).sort();
  }, [sortedRecords]);

  const [selectedYear, setSelectedYear] = useState(() => years[years.length - 1] || "2026");

  const yearIndex = years.indexOf(selectedYear);
  const hasPrevYear = yearIndex > 0;
  const hasNextYear = yearIndex < years.length - 1;

  const selectedMetricInfo = METRICS.find((m) => m.key === metric)!;

  const getValue = (record: MonthlyRecord) => record[metric] as number;

  const monthlyData = useMemo(
    () => sortedRecords.filter((r) => r.month.startsWith(selectedYear)),
    [sortedRecords, selectedYear]
  );

  const yearlyData = useMemo(() => {
    const map = new Map<string, { total: number; count: number; records: MonthlyRecord[] }>();
    sortedRecords.forEach((r) => {
      const y = r.month.slice(0, 4);
      const entry = map.get(y) || { total: 0, count: 0, records: [] };
      entry.total += getValue(r);
      entry.count += 1;
      entry.records.push(r);
      map.set(y, entry);
    });
    return Array.from(map.entries())
      .map(([year, data]) => ({
        year,
        avg: Math.round(data.total / data.count),
        latest: getValue(data.records[data.records.length - 1]),
        count: data.count,
      }))
      .sort((a, b) => a.year.localeCompare(b.year));
  }, [sortedRecords, metric]);

  const maxValue = useMemo(() => {
    if (viewMode === "monthly") {
      return Math.max(...monthlyData.map(getValue), 1);
    }
    return Math.max(...yearlyData.map((d) => d.latest), 1);
  }, [viewMode, monthlyData, yearlyData, metric]);

  const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const getMonthLabel = (monthStr: string) => MONTH_LABELS[parseInt(monthStr.split("-")[1]) - 1];

  return (
    <div className="space-y-5 pb-4">
      {/* Header */}
      <div className="px-5 pt-7">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
            <LayoutGrid className="w-4 h-4 text-blue-600" />
          </div>
          <h2 className="text-foreground">Overview</h2>
        </div>
        <p className="text-muted-foreground text-[13px] ml-[42px]">
          Track your assets over time
        </p>
      </div>

      {/* Metric chips */}
      <div className="px-5">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {METRICS.map((m) => (
            <button
              key={m.key}
              onClick={() => setMetric(m.key)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] transition-all flex items-center gap-1.5 ${
                metric === m.key
                  ? "bg-gray-900 text-white shadow-sm"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100"
              }`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* View toggle */}
      <div className="px-5">
        <div className="flex bg-gray-50 rounded-xl p-1 border border-gray-100">
          <button
            onClick={() => setViewMode("monthly")}
            className={`flex-1 py-2 rounded-lg text-[13px] transition-all ${
              viewMode === "monthly" ? "bg-white text-foreground shadow-sm" : "text-gray-400"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setViewMode("yearly")}
            className={`flex-1 py-2 rounded-lg text-[13px] transition-all ${
              viewMode === "yearly" ? "bg-white text-foreground shadow-sm" : "text-gray-400"
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Year navigator */}
      {viewMode === "monthly" && (
        <div className="flex items-center justify-center gap-5">
          <button
            onClick={() => hasPrevYear && setSelectedYear(years[yearIndex - 1])}
            disabled={!hasPrevYear}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 disabled:opacity-20"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-foreground font-[600] text-[16px] tabular-nums">{selectedYear}</span>
          <button
            onClick={() => hasNextYear && setSelectedYear(years[yearIndex + 1])}
            disabled={!hasNextYear}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 disabled:opacity-20"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Data */}
      <div className="px-5">
        {viewMode === "monthly" ? (
          monthlyData.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-[14px]">
              No records for {selectedYear}
            </div>
          ) : (
            <div className="space-y-2">
              {monthlyData.map((record, idx) => {
                const val = getValue(record);
                const barWidth = Math.max((val / maxValue) * 100, 2);
                const prevVal = idx > 0 ? getValue(monthlyData[idx - 1]) : null;
                const diff = prevVal !== null ? val - prevVal : null;
                return (
                  <div
                    key={record.month}
                    onClick={() => navigate(`/month/${record.month}`)}
                    className="rounded-xl border border-gray-100 px-4 py-3.5 bg-white cursor-pointer hover:border-gray-200 active:bg-gray-50/50 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[14px] text-foreground font-[500]">
                        {getMonthLabel(record.month)}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="text-right m-[0px] px-[1px] py-[0px]">
                          {diff !== null && (
                            <span
                              className={`mr-1.5 text-[12px] tabular-nums ${
                                diff > 0 ? "text-emerald-500" : diff < 0 ? "text-red-400" : "text-gray-400"
                              }`}
                            >
                              {diff > 0 ? "+" : ""}{formatWon(diff)}
                            </span>
                          )}
                          <span className={`font-[600] text-[15px] tabular-nums ${selectedMetricInfo.color}`}>
                            {formatWon(val)}
                          </span>
                        </div>
                        <GoIcon className="w-3.5 h-3.5 text-gray-300" />
                      </div>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${selectedMetricInfo.barColor} transition-all duration-500`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : yearlyData.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground text-[14px]">
            No records yet
          </div>
        ) : (
          <div className="space-y-2">
            {yearlyData.map((item) => {
              const barWidth = Math.max((item.latest / maxValue) * 100, 2);
              return (
                <div
                  key={item.year}
                  onClick={() => {
                    setViewMode("monthly");
                    setSelectedYear(item.year);
                  }}
                  className="rounded-xl border border-gray-100 px-4 py-4 bg-white cursor-pointer hover:border-gray-200 active:bg-gray-50/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-[600] text-foreground">{item.year}</span>
                    <span className="text-muted-foreground text-[12px]">
                      {item.count} months
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-muted-foreground text-[12px]">Latest</span>
                    <span className={`font-[600] text-[15px] tabular-nums ${selectedMetricInfo.color}`}>
                      {formatWon(item.latest)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-muted-foreground text-[12px]">Avg</span>
                    <span className="text-[13px] text-muted-foreground tabular-nums">
                      {formatWon(item.avg)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${selectedMetricInfo.barColor} transition-all duration-500`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}