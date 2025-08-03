import React from "react";
import SingleLineChart from "./SingleLineChart";
import MultiLineChart from "./MultiLineChart";

interface ChartProps {
  title: string;
  data: any[];
}

const Chart = ({ title, data }: ChartProps) => {
  const isMultipleData = Array.isArray(data[0][1]);
  return (
    <div>
      
      {isMultipleData ? (
        <div>
          <MultiLineChart title={title} data={data} />
        </div>
      ) : (
        <div>
          <SingleLineChart title={title} data={data} />
        </div>
      )}
    </div>
  );
};

export default Chart;
