import React, { useEffect, useState } from 'react';
import Header from './components/header';
import ExpenseForm from './components/ExpenseForm';
import IncomeForm from './components/IncomeForm';
import Dashboard from './pages/Dashboard';

const EXP_KEY = 'myapp_expenses_v1';
const INC_KEY = 'myapp_incomes_v1';

const initialExpenses = JSON.parse(localStorage.getItem(EXP_KEY) || '[]');
const initialIncomes = JSON.parse(localStorage.getItem(INC_KEY) || '[]');

export default function App() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [incomes, setIncomes] = useState(initialIncomes);

  useEffect(() => {
    localStorage.setItem(EXP_KEY, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(INC_KEY, JSON.stringify(incomes));
  }, [incomes]);

  const addExpense = (expense) => {
    const newExpense = { ...expense, id: Date.now() + Math.random() };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const addIncome = (income) => {
    const newIncome = { ...income, id: Date.now() + Math.random() };
    setIncomes((prev) => [newIncome, ...prev]);
  };

  const deleteIncome = (id) => {
    setIncomes((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto p-6">
        <div className="space-y-4 mb-6">
          <div>
            <ExpenseForm onAdd={addExpense} />
          </div>
          <div>
            <IncomeForm onAdd={addIncome} />
          </div>
        </div>

  <Dashboard
    expenses={expenses}
    incomes={incomes}
    onDeleteExpense={deleteExpense}
    onDeleteIncome={deleteIncome}
  />
</main>
    </div>
  );
}
