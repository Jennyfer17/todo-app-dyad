"use client";

import React from 'react';

const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 mt-16">
      <img
        src="https://assets.dyad.ai/empty-screen-illustration.png" // URL da imagem atualizada para corresponder ao anexo
        alt="No tasks"
        className="w-64 h-auto mb-8 opacity-90" // Ajustes de tamanho e opacidade
      />
      <h2 className="text-2xl font-bold text-white mb-2">What do you want to do today?</h2> {/* Texto atualizado */}
      <p className="text-gray-400 text-lg">
        Tap + to add your tasks
      </p>
    </div>
  );
};

export default EmptyState;