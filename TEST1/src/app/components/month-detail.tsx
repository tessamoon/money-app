import { useCallback, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { MonthNavigator } from "./month-navigator";
import { AssetSnapshot } from "./asset-snapshot";
import { MonthlyAllocation } from "./monthly-allocation";
import { SavingsList } from "./savings-list";
import { InvestmentsList } from "./investments-list";
import { MonthlyRecord, AllocationItem, SavingsItem, Investment } from "./types";

interface MonthDetailProps {
  records: MonthlyRecord[];
  onUpdateRecords: React.Dispatch<React.SetStateAction<MonthlyRecord[]>>;
}

export function MonthDetail({ records, onUpdateRecords }: MonthDetailProps) {
  const { month } = useParams<{ month: string }>();
  const navigate = useNavigate();

  const sortedMonths = useMemo(
    () => records.map((r) => r.month).sort(),
    [records]
  );

  const currentMonth = month || sortedMonths[sortedMonths.length - 1];
  const currentRecord = records.find((r) => r.month === currentMonth);
  const currentIndex = sortedMonths.indexOf(currentMonth);

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < sortedMonths.length - 1;

  const prevRecord = useMemo(() => {
    if (currentIndex <= 0) return null;
    return records.find((r) => r.month === sortedMonths[currentIndex - 1]) ?? null;
  }, [currentIndex, sortedMonths, records]);

  const handlePrev = useCallback(() => {
    if (hasPrev) navigate(`/month/${sortedMonths[currentIndex - 1]}`, { replace: true });
  }, [hasPrev, sortedMonths, currentIndex, navigate]);

  const handleNext = useCallback(() => {
    if (hasNext) navigate(`/month/${sortedMonths[currentIndex + 1]}`, { replace: true });
  }, [hasNext, sortedMonths, currentIndex, navigate]);

  const updateCurrentRecord = useCallback(
    (updater: (record: MonthlyRecord) => MonthlyRecord) => {
      onUpdateRecords((prev) =>
        prev.map((r) => (r.month === currentMonth ? updater(r) : r))
      );
    },
    [currentMonth, onUpdateRecords]
  );

  // Snapshot field update
  const handleUpdateSnapshotField = useCallback(
    (field: "beforePayday" | "afterPayday", value: number) => {
      updateCurrentRecord((r) => ({ ...r, [field]: value }));
    },
    [updateCurrentRecord]
  );

  // Allocation
  const handleAddAllocation = useCallback(
    (item: AllocationItem) => {
      updateCurrentRecord((r) => ({ ...r, allocations: [...r.allocations, item] }));
    },
    [updateCurrentRecord]
  );
  const handleRemoveAllocation = useCallback(
    (id: string) => {
      updateCurrentRecord((r) => ({ ...r, allocations: r.allocations.filter((a) => a.id !== id) }));
    },
    [updateCurrentRecord]
  );

  // Savings
  const handleAddSavings = useCallback(
    (item: SavingsItem) => {
      updateCurrentRecord((r) => ({ ...r, savingsItems: [...r.savingsItems, item] }));
    },
    [updateCurrentRecord]
  );
  const handleRemoveSavings = useCallback(
    (id: string) => {
      updateCurrentRecord((r) => ({ ...r, savingsItems: r.savingsItems.filter((s) => s.id !== id) }));
    },
    [updateCurrentRecord]
  );
  const handleUpdateSavings = useCallback(
    (item: SavingsItem) => {
      updateCurrentRecord((r) => ({
        ...r,
        savingsItems: r.savingsItems.map((s) => (s.id === item.id ? item : s)),
      }));
    },
    [updateCurrentRecord]
  );

  // Investments
  const handleAddInvestment = useCallback(
    (item: Investment) => {
      updateCurrentRecord((r) => ({ ...r, investments: [...r.investments, item] }));
    },
    [updateCurrentRecord]
  );
  const handleRemoveInvestment = useCallback(
    (id: string) => {
      updateCurrentRecord((r) => ({ ...r, investments: r.investments.filter((inv) => inv.id !== id) }));
    },
    [updateCurrentRecord]
  );
  const handleUpdateInvestment = useCallback(
    (item: Investment) => {
      updateCurrentRecord((r) => ({
        ...r,
        investments: r.investments.map((inv) => (inv.id === item.id ? item : inv)),
      }));
    },
    [updateCurrentRecord]
  );

  if (!currentRecord) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <p className="text-muted-foreground">Record not found</p>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-[14px]"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Back button */}
      <div className="px-5 pt-5">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-gray-400 text-[13px] hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Overview
        </button>
      </div>

      <MonthNavigator
        month={currentMonth}
        payday={currentRecord.payday}
        salary={currentRecord.salary}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={hasPrev}
        hasNext={hasNext}
      />

      <div className="mt-4 space-y-6 pb-8">
        <AssetSnapshot
          beforePayday={currentRecord.beforePayday}
          afterPayday={currentRecord.afterPayday}
          beforeDate={currentRecord.beforeDate}
          afterDate={currentRecord.afterDate}
          prevBeforePayday={prevRecord?.beforePayday ?? null}
          onUpdateField={handleUpdateSnapshotField}
        />

        <MonthlyAllocation
          allocations={currentRecord.allocations}
          onAdd={handleAddAllocation}
          onRemove={handleRemoveAllocation}
        />

        <SavingsList
          savingsItems={currentRecord.savingsItems}
          onAdd={handleAddSavings}
          onRemove={handleRemoveSavings}
          onUpdate={handleUpdateSavings}
        />

        <InvestmentsList
          investments={currentRecord.investments}
          onAdd={handleAddInvestment}
          onRemove={handleRemoveInvestment}
          onUpdate={handleUpdateInvestment}
        />
      </div>
    </>
  );
}