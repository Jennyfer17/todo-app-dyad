"use client";

import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DrawerTrigger } from '@/components/ui/drawer';

interface AddTaskButtonProps {
  onClick: () => void;
}

const AddTaskButton: React.FC<AddTaskButtonProps> = ({ onClick }) => {
  return (
    <DrawerTrigger asChild>
      <Button
        className="fixed bottom-10 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center shadow-lg z-[60]"
        size="icon"
        onClick={onClick}
      >
        <Plus className="h-8 w-8 text-white" />
      </Button>
    </DrawerTrigger>
  );
};

export default AddTaskButton;