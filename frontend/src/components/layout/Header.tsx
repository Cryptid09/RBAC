import React from 'react';

export function Header() {
  return (
    <header className="bg-white border-b border-indigo-100 h-16 flex items-center px-6 shadow-sm">
      <div className="flex-1"></div>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-sm font-medium text-indigo-700">
        <span className="w-2 h-2 rounded-full bg-green-600"></span>
        Admin View
      </div>
    </header>
  );
}
