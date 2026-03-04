import { useOutletContext } from "react-router";
import { MonthlyRecord } from "../types";
import { HomeScreen } from "../home-screen";

type ContextType = {
  records: MonthlyRecord[];
  setRecords: React.Dispatch<React.SetStateAction<MonthlyRecord[]>>;
};

export function HomePage() {
  const { records } = useOutletContext<ContextType>();
  return <HomeScreen records={records} />;
}
