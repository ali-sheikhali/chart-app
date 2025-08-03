import Chart from "./Chart";
import { useChartData } from "../hooks/useChartData";

function ChartLoader() {
 
  const{chartData, loading, error } = useChartData()

  if (loading) return <div className="text-center mt-10 text-gray-500">در حال بارگذاری...</div>;
  if (error) return <div className="text-center mt-10 text-red-600">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="w-full text-center text-3xl font-extrabold mb-8 text-gray-800">
        Chart Data App
      </h1>
      {chartData.map((chartItem, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md p-6 mb-8">
          <Chart {...chartItem} />
        </div>
      ))}
    </div>
  );
}


export default ChartLoader;
