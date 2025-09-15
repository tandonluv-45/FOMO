import React, { useState } from 'react';

export default function IncomeForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) return;
    onAdd({
      title,
      amount: parseFloat(amount),
      date
    });
    setTitle('');
    setAmount('');
    setDate('');
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <h3 className="font-medium mb-2">Add Income</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Income title (e.g., Salary)"
          className="border rounded p-2 md:col-span-2"
        />
        <input
          value={amount}
          onChange={e => setAmount(e.target.value)}
          type="number"
          step="0.01"
          placeholder="Amount"
          className="border rounded p-2"
        />
        <input
          value={date}
          onChange={e => setDate(e.target.value)}
          type="date"
          className="border rounded p-2 md:col-span-2"
        />
        <button
          type="submit"
          className="bg-green-600 text-white rounded p-2 hover:bg-green-700 md:col-span-1"
        >
          Add Income
        </button>
      </div>
    </form>
  );
}
