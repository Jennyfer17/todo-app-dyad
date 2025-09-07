"use client";

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FilterDropdownProps {
  label: string;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ label }) => {
  return (
    <Button
      variant="secondary"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700"
    >
      <span>{label}</span>
      <ChevronDown className="h-4 w-4" />
    </Button>
  );
};

export default FilterDropdown;