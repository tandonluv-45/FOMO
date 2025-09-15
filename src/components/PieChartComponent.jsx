import React, { useMemo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = [
  '#60A5FA',
  '#F472B6', 
  '#F59E0B', 
  '#34D399', 
  '#A78BFA'  
];

export default function PieChartComponent({ totals = {}, categories = [] }){
  const data = useMemo(() => {
    const labels = categories.map(c => c.label);
    const values = categories.map(c => Number(totals[c.key] || 0));
    const bgColors = categories.map((_, idx) => COLORS[idx % COLORS.length]);
    return {
      labels,
      datasets: [{
        data: values,
        backgroundColor: bgColors,
        borderWidth: 0
      }]
    };
  }, [totals, categories]);

  const options = {
    plugins: {
      legend: { position: 'bottom' }
    },
    maintainAspectRatio: false
  };

  return (
    <div style={{ height: 260 }}>
      <Pie data={data} options={options} />
    </div>
  );
}
