import { useOutletContext } from "react-router";
import { MonthlyRecord } from "../types";
import { MonthDetail } from "../month-detail";

type ContextType = {
  records: MonthlyRecord[];
  setRecords: React.Dispatch<React.SetStateAction<MonthlyRecord[]>>;
};

export function MonthPage() {
  const { records, setRecords } = useOutletContext<ContextType>();
  return <MonthDetail records={records} onUpdateRecords={setRecords} />;
}
