"use client";

import React from 'react';
import { Circle, CheckCircle, Bookmark, GraduationCap, Home, Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TaskItemProps {
  title: string;
  time: string;
  category?: 'University' | 'Home' | 'Work';
  priority?: number;
  completed: boolean;
  onToggleComplete: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  title,
  time,
  category,
  priority,
  completed,
  onToggleComplete,
}) => {
  const categoryColors = {
    University: 'bg-blue-600 hover:bg-blue-500',
    Home: 'bg-red-600 hover:bg-red-500',
    Work: 'bg-yellow-600 hover:bg-yellow-500',
  };

  const categoryIcons = {
    University: <GraduationCap className="h-3 w-3 mr-1" />,
    Home: <Home className="h-3 w-3 mr-1" />,
    Work: <Briefcase className="h-3 w-3 mr-1" />,
  };

  return (
    <div className="flex items-center bg-gray-800 p-4 rounded-lg shadow-md mb-3">
      <button onClick={onToggleComplete} className="mr-4 text-gray-400 hover:text-white">
        {completed ? <CheckCircle className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
      </button>
      <div className="flex-grow">
        <h3 className={`text-lg font-medium ${completed ? 'line-through text-gray-500' : 'text-white'}`}>
          {title}
        </h3>
        <p className={`text-sm ${completed ? 'text-gray-600' : 'text-gray-400'}`}>{time}</p>
      </div>
      <div className="flex items-center gap-2">
        {category && (
          <Badge className={`px-3 py-1 rounded-full text-xs ${categoryColors[category]}`}>
            {categoryIcons[category]}
            {category}
          </Badge>
        )}
        {priority && (
          <Badge variant="secondary" className="px-3 py-1 rounded-full text-xs bg-gray-700 text-gray-300">
            <Bookmark className="h-3 w-3 mr-1" />
            {priority}
          </Badge>
        )}
      </div>
    </div>
  );
};

export default TaskItem;