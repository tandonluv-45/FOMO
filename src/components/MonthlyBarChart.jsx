import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const INCOME_COLOR = 'rgba(34,197,94,0.85)';  
const EXP_COLOR = 'rgba(239,68,68,0.85)';   

export default function MonthlyBarChart({ months = [], incomeTotals = [], expenseTotals = [] }) {
  const data = useMemo(() => ({
    labels: months,
    datasets: [
      {
        label: 'Income',
        data: incomeTotals,
        backgroundColor: INCOME_COLOR,
        borderRadius: 6,
        barThickness: 18
      },
      {
        label: 'Expenses',
        data: expenseTotals,
        backgroundColor: EXP_COLOR,
        borderRadius: 6,
        barThickness: 18
      }
    ]
  }), [months, incomeTotals, expenseTotals]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: context => `₹${Number(context.raw || 0).toFixed(2)}`
        }
      },
      title: {
        display: false
      }
    },
    scales: {
      x: {
        grid: { display: false }
      },
      y: {
        ticks: {
          callback: (val) => `₹${val}`
        },
        beginAtZero: true
      }
    }
  };

  return (
    <div style={{ height: 300 }}>
      <Bar data={data} options={options} />
    </div>
  );
}
