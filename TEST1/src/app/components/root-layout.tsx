import { useState, useCallback, useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { LayoutGrid, Plus, FileText } from "lucide-react";
import { mockData } from "./mock-data";
import { MonthlyRecord } from "./types";
import { AddRecordModal } from "./add-record-modal";

export function RootLayout() {
  const [records, setRecords] = useState<MonthlyRecord[]>(mockData);
  const [modalOpen, setModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const sortedMonths = useMemo(
    () => records.map((r) => r.month).sort(),
    [records]
  );

  const handleSaveNewMonth = useCallback(
    (record: MonthlyRecord) => {
      setRecords((prev) =>
        [...prev, record].sort((a, b) => a.month.localeCompare(b.month))
      );
      navigate(`/month/${record.month}`);
    },
    [navigate]
  );

  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[430px] mx-auto bg-white min-h-screen pb-24 shadow-sm relative">
        <Outlet context={{ records, setRecords }} />
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <div className="max-w-[430px] mx-auto bg-white/95 backdrop-blur-sm border-t border-gray-100 grid grid-cols-3 items-end safe-area-bottom px-[0px] py-[6px]">
          <button
            onClick={() => navigate("/")}
            className={`flex flex-col items-center py-3 gap-1 transition-colors ${ isHome ? "text-blue-600" : "text-gray-400" } px-[0px] py-[12px] m-[0px]`}
          >
            <LayoutGrid className="w-[20px] h-[20px]" />
            <span className="text-[11px]">Overview</span>
          </button>

          <button
            onClick={() => setModalOpen(true)}
            className="flex flex-col items-center justify-self-center -mt-3"
          >
            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/25 active:bg-blue-700 transition-colors mx-[0px] my-[11px]">
              <Plus className="w-5 h-5" />
            </div>
          </button>

          <button
            onClick={() => {
              const latest = sortedMonths[sortedMonths.length - 1];
              if (latest) navigate(`/month/${latest}`);
            }}
            className={`flex flex-col items-center py-3 gap-1 transition-colors ${
              !isHome ? "text-blue-600" : "text-gray-400"
            }`}
          >
            <FileText className="w-[20px] h-[20px]" />
            <span className="text-[11px]">Detail</span>
          </button>
        </div>
      </div>

      <AddRecordModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveNewMonth}
        existingMonths={sortedMonths}
      />
    </div>
  );
}