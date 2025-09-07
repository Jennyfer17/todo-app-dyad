"use client";

import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Flag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  id: string;
  title: string;
  time: string;
  category?: 'University' | 'Home' | 'Work';
  priority?: number; // Adicionar prioridade
  completed: boolean;
  description?: string;
  onToggleComplete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  id,
  title,
  time,
  category,
  priority,
  completed,
  description,
  onToggleComplete,
}) => {
  const getCategoryColor = (category?: 'University' | 'Home' | 'Work') => {
    switch (category) {
      case 'University': return 'bg-blue-500';
      case 'Home': return 'bg-green-500';
      case 'Work': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColorClass = (priority?: number) => {
    switch (priority) {
      case 1: return "text-red-500";
      case 2: return "text-orange-500";
      case 3: return "text-yellow-500";
      case 4: return "text-green-500";
      default: return "text-gray-400";
    }
  };

  return (
    <div
      className={cn(
        "flex items-center p-4 rounded-lg shadow-md transition-all duration-200",
        completed ? "bg-gray-700 opacity-60 line-through" : "bg-gray-800"
      )}
    >
      <Checkbox
        id={`task-${id}`}
        checked={completed}
        onCheckedChange={() => onToggleComplete(id)}
        className="mr-4 border-gray-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
      />
      <div className="flex-grow">
        <label
          htmlFor={`task-${id}`}
          className={cn(
            "text-lg font-medium cursor-pointer",
            completed ? "text-gray-400" : "text-white"
          )}
        >
          {title}
        </label>
        <p className={cn("text-sm", completed ? "text-gray-500" : "text-gray-400")}>
          {time}
        </p>
      </div>
      <div className="flex items-center space-x-2 ml-4">
        {priority !== undefined && (
          <Flag className={cn("h-5 w-5", getPriorityColorClass(priority))} />
        )}
        {category && (
          <span
            className={cn(
              "px-2 py-1 rounded-full text-xs font-semibold text-white",
              getCategoryColor(category)
            )}
          >
            {category}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskItem;