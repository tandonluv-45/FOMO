import React from 'react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">FOMO</h1>
        <nav className="text-sm text-gray-600">Welcome</nav>
      </div>
    </header>
  );
}
