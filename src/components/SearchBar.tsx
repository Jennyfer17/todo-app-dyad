"use client";

import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const SearchBar: React.FC = () => {
  return (
    <div className="relative mx-4 mt-4">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      <Input
        type="text"
        placeholder="Search for your task..."
        className="pl-10 pr-4 py-2 rounded-lg bg-gray-800 border-none text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default SearchBar;