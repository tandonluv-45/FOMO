import React, { useMemo } from 'react';
import { CATEGORIES } from '../constants/categories';
import PieChartComponent from '../components/PieChartComponent';
import MonthlyBarChart from '../components/MonthlyBarChart';

function getLastNMonthsLabels(n = 6, refDate = new Date()) {
  const months = [];
  const d = new Date(refDate.getFullYear(), refDate.getMonth(), 1);
  d.setMonth(d.getMonth() - (n - 1));
  for (let i = 0; i < n; i++) {
    months.push(d.toLocaleString('default', { month: 'short', year: 'numeric' }));
    d.setMonth(d.getMonth() + 1);
  }
  return months;
}

function sumByMonth(items = [], nMonths = 6) {
  const labels = getLastNMonthsLabels(nMonths);
  const sums = labels.map(() => 0);
  items.forEach(it => {
    const dt = new Date(it.date);
    if (isNaN(dt)) return;
    const label = dt.toLocaleString('default', { month: 'short', year: 'numeric' });
    const idx = labels.indexOf(label);
    if (idx >= 0) sums[idx] += Number(it.amount || 0);
  });
  return { labels, sums };
}

export default function Dashboard({
  expenses = [],
  incomes = [],
  onDeleteExpense,
  onDeleteIncome
}) {

  const totals = useMemo(() => {
    const map = {};
    CATEGORIES.forEach(c => map[c.key] = 0);
    expenses.forEach(e => {
      const key = e.category || 'other';
      if (map[key] !== undefined) map[key] += Number(e.amount || 0);
      else map[key] = (map[key] || 0) + Number(e.amount || 0);
    });
    return map;
  }, [expenses]);

  const totalExpenses = Object.values(totals).reduce((s, v) => s + v, 0);
  const totalIncome = incomes.reduce((s, i) => s + Number(i.amount || 0), 0);
  const balance = totalIncome - totalExpenses;

  const N_MONTHS = 6;
  const incMonthly = sumByMonth(incomes, N_MONTHS);
  const expMonthly = sumByMonth(expenses, N_MONTHS);

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Totals row */}
      <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <div className="text-sm text-gray-500">Total Income</div>
          <div className="text-2xl font-semibold">₹{totalIncome.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Total Expenses</div>
          <div className="text-2xl font-semibold text-red-600">₹{totalExpenses.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Balance</div>
          <div className={`text-2xl font-semibold ${balance < 0 ? 'text-red-600' : 'text-green-600'}`}>
            ₹{balance.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Monthly bar chart */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-medium mb-3">Income vs Expenses (Last {N_MONTHS} months)</h2>
        <MonthlyBarChart
          months={incMonthly.labels}
          incomeTotals={incMonthly.sums}
          expenseTotals={expMonthly.sums}
        />
      </div>

      {/* Pie + recent lists */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-medium mb-3">Spending by Category</h2>
          <PieChartComponent totals={totals} categories={CATEGORIES} />
          <div className="mt-4">
            <div className="text-sm text-gray-600 mb-2">Total spent: ₹{totalExpenses.toFixed(2)}</div>
            <ul className="space-y-2">
              {CATEGORIES.map(c => {
                const val = totals[c.key] || 0;
                const pct = totalExpenses ? (val / totalExpenses * 100).toFixed(1) : 0;
                return (
                  <li key={c.key} className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{c.label}</div>
                      <div className="text-xs text-gray-500">₹{val.toFixed(2)} • {pct}%</div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-medium mb-3">Recent Activity</h2>

          <div className="mb-4">
            <div className="font-medium mb-2">Incomes</div>
            {incomes.length === 0 && <div className="text-sm text-gray-500">No incomes yet.</div>}
            <div className="space-y-2 mt-2">
              {incomes.map(i => (
                <div key={i.id} className="flex justify-between items-center border rounded p-2">
                  <div>
                    <div className="font-medium">{i.title}</div>
                    <div className="text-xs text-gray-500">{new Date(i.date).toLocaleDateString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">₹{Number(i.amount).toFixed(2)}</div>
                    <button onClick={() => onDeleteIncome && onDeleteIncome(i.id)} className="text-xs text-red-500 mt-1">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-medium mb-2">Expenses</div>
            {expenses.length === 0 && <div className="text-sm text-gray-500">No expenses yet.</div>}
            <div className="space-y-2 mt-2">
              {expenses.map(e => (
                <div key={e.id} className="flex justify-between items-center border rounded p-2">
                  <div>
                    <div className="font-medium">{e.title}</div>
                    <div className="text-xs text-gray-500">{new Date(e.date).toLocaleDateString()} • {(CATEGORIES.find(c=>c.key===e.category)||{label:'Unknown'}).label}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">₹{Number(e.amount).toFixed(2)}</div>
                    <button onClick={() => onDeleteExpense && onDeleteExpense(e.id)} className="text-xs text-red-500 mt-1">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
