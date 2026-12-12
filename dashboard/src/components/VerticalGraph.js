import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: "#0f172a",
        font: {
          size: 13,
          weight: "700",
        },
      },
    },
    title: {
      display: true,
      text: "Holdings",
      color: "#0f172a",
      font: {
        size: 15,
        weight: "700",
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#0f172a",
        font: {
          size: 12,
          weight: "600",
        },
      },
    },
    y: {
      ticks: {
        color: "#334155",
        font: {
          size: 12,
          weight: "600",
        },
      },
    },
  },
};

export function VerticalGraph({ data }) {
  const enhancedData = {
    ...data,
    datasets: (data.datasets || []).map((ds) => ({
      ...ds,
      backgroundColor: "#2563eb",
      borderColor: "#1d4ed8",
      borderWidth: 1,
    })),
  };

  return <Bar options={options} data={enhancedData} />;
}
