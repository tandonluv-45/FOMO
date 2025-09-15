import React, { useState } from 'react';
import { CATEGORIES } from '../constants/categories';

export default function ExpenseForm({ onAdd }){
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].key);

  const submit = (e) => {
    e.preventDefault();
    if(!title || !amount || !date) return;

    onAdd({
      title,
      amount: parseFloat(amount),
      date,
      category
    });

     setTitle('');
    setAmount('');
    setDate('');
    setCategory(CATEGORIES[0].key);
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Expense title"
          className="border rounded p-2 md:col-span-2"
        />
        <input
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Amount"
          type="number"
          step="0.01"
          className="border rounded p-2"
        />
        <input
          value={date}
          onChange={e => setDate(e.target.value)}
          type="date"
          className="border rounded p-2"
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="border rounded p-2 md:col-span-2"
        >
          {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700 md:col-span-2"
        >
          Add Expense
        </button>
      </div>
    </form>
  );
}
