import { useEffect, useState } from "react";

interface ChartProps {
  title: string;
  data: any[];
}

export const useChartData = () => {
  const [chartData, setChartData] = useState<ChartProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        if (!res.ok) throw new Error("مشکل در دریافت داده‌ها");
        return res.json();
      })
      .then((data) => {
        setChartData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { chartData, loading, error };
};
