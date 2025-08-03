import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

interface MultiLineChartProps {
  title: string;
  data: [number, (number | null)[]][];
}

const colors = ["blue", "green", "red"];

const MultiLineChart = ({ title, data }: MultiLineChartProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 600;
    const height = 300;
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove();

    const seriesCount = data[0][1].length;
    const series: [number, number | null][][] = Array.from(
      { length: seriesCount },
      () => []
    );

    data.forEach(([timestamp, values]) => {
      values.forEach((v, i) => {
        series[i].push([timestamp, v]);
      });
    });

    const allValidValues = series.flat().filter((d) => d[1] !== null) as [
      number,
      number
    ][];

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(allValidValues, (d) => d[0]) as [number, number])
      .range([margin.left, width - margin.right]);

    const yScale = d3
      .scaleLinear()
      .domain(d3.extent(allValidValues, (d) => d[1]) as [number, number])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const lineGenerator = d3
      .line<[number, number | null]>()
      .curve(d3.curveMonotoneX)
      .defined((d) => d[1] !== null)
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]!));

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale));

    series.forEach((serie, i) => {
      svg
        .append("path")
        .datum(serie)
        .attr("fill", "none")
        .attr("stroke", colors[i])
        .attr("stroke-width", 2)
        .attr("d", lineGenerator);
    });
  }, [data]);

  return (
    <div className="my-6">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <div className="w-full flex flex-col justify-center items-center">
        <svg ref={svgRef}></svg>
        <div className="flex justify-center gap-4 mt-2">
          {["Series 1", "Series 2", "Series 3"].map((label, i) => (
            <div
              key={i}
              className="flex items-center gap-1 text-sm text-gray-700"
            >
              <div
                className="w-4 h-2"
                style={{ backgroundColor: colors[i] }}
              ></div>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MultiLineChart;
