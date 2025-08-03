import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

interface SingleLineChartProps {
  title: string;
  data: [number, number | null][];
}

const SingleLineChart = ({ title, data }: SingleLineChartProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 500;
    const height = 300;
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove(); 

   
    const filteredData = data.filter((d) => d[1] !== null) as [
      number,
      number
    ][];

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, (d) => d[0]) as [number, number])
      .range([margin.left, width - margin.right]);

    const yScale = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, (d) => d[1]) as [number, number])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const line = d3
      .line<[number, number]>()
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

   
    svg
      .append("path")
      .datum(filteredData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2)
      .attr("d", line);
  }, [data]);

  return (
    <div className="my-6">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <div className="w-full flex justify-center items-center">
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
};

export default SingleLineChart;
