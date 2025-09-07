"use client";

import React from 'react';

const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 mt-16">
      <img
        src="https://assets.dyad.ai/empty-state.png" // Placeholder image URL
        alt="No tasks"
        className="w-48 h-48 mb-6 opacity-70"
      />
      <h2 className="text-2xl font-bold text-gray-300 mb-2">No tasks yet!</h2>
      <p className="text-gray-400 text-lg">
        Click the '+' button to add your first task.
      </p>
    </div>
  );
};

export default EmptyState;