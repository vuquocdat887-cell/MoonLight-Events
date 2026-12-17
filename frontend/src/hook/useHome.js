import { useMemo } from "react";
import { useData } from "../cotex/HookContext";

export default function useHome() {
  const { featured } = useData();

  const months = useMemo(() => {
    return featured
      .filter((f) => new Date(f.startDate).getMonth() === new Date().getMonth())
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  }, [featured]);

  const currently = useMemo(() => {
    const now = new Date();

    return months.filter(
      (f) => now >= new Date(f.startDate) && now <= new Date(f.endDate),
    );
  }, [months]);

  const upcoming = useMemo(() => {
    const now = new Date();

    return months.filter((f) => new Date(f.startDate) > now);
  }, [months]);

  return {
    months,
    currently,
    upcoming,
  };
}
