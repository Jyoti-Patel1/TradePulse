import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export function DoughnoutChart({ data }) {
  const options = {
    plugins: {
      legend: {
        labels: {
          color: "#1e293b",
          font: {
            size: 12,
            weight: "600",
          },
        },
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}
