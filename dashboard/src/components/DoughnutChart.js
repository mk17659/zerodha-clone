import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

// Register required Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

// Chart Options
const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "bottom",
    },
    tooltip: {
      enabled: true,
    },
  },
};

function DoughnutChart({ data }) {
  return (
    <div
      style={{
        width: "350px",
        height: "350px",
        margin: "20px auto",
      }}
    >
      <Doughnut data={data} options={options} />
    </div>
  );
}

export default DoughnutChart;