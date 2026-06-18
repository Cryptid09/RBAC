import React from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="mb-4 text-gray-600">Page not found</p>
      <Link to="/" className="text-blue-600 hover:underline">Return to Dashboard</Link>
    </div>
  );
}
