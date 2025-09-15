import React from 'react';
import ExpenseItem from './ExpenseItem';

export default function ExpenseList({ items = [], onDelete, prevMonthClosing = 0 }) {
  if (!items || items.length === 0) {
    return <p className="text-gray-600">No transactions yet.</p>;
  }

   const chronological = [...items].sort((a, b) => new Date(a.date) - new Date(b.date));
  const running = [];
  let bal = Number(prevMonthClosing || 0);

  for (let t of chronological) {
    bal += (t.type === 'income' ? Number(t.amount || 0) : -Number(t.amount || 0));
    running.push({ ...t, runningBalance: bal });
  }

  const display = [...running].reverse();

  return (
    <ul className="space-y-3">
      {display.map(item => (
        <ExpenseItem key={item.id} item={item} onDelete={onDelete} />
      ))}
    </ul>
  );
}
