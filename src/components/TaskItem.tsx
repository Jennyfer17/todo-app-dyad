"use client";

import React, { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Flag, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { DeleteConfirmationDialog } from './DeleteConfirmationDialog';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate

interface TaskItemProps {
  id: string;
  title: string;
  time: string;
  category?: 'University' | 'Home' | 'Work';
  priority?: number;
  completed: boolean;
  description?: string;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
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
  onDeleteTask,
}) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const navigate = useNavigate(); // Inicializar useNavigate

  const getCategoryColor = (category?: 'University' | 'Home' | 'Work') => {
    switch (category) {
      case 'University': return 'bg-blue-500';
      case 'Home': return 'bg-green-500';
      case 'Work': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityFlagColorClass = (priority?: number) => {
    switch (priority) {
      case 1: return "text-red-500";
      case 2: return "text-orange-500";
      case 3: return "text-yellow-500";
      case 4: return "text-green-500";
      default: return "text-gray-400";
    }
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevenir que o clique propague para o item da tarefa
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    onDeleteTask(id);
  };

  const handleTaskClick = () => {
    navigate(`/task/${id}`); // Navegar para a página de detalhes da tarefa
  };

  return (
    <>
      <div
        className={cn(
          "flex items-center p-4 rounded-lg shadow-md transition-all duration-200 cursor-pointer", // Adicionar cursor-pointer
          completed ? "bg-gray-700 opacity-60 line-through" : "bg-gray-800"
        )}
        onClick={handleTaskClick} // Adicionar onClick para navegação
      >
        <Checkbox
          id={`task-${id}`}
          checked={completed}
          onCheckedChange={() => onToggleComplete(id)}
          className="mr-4 border-gray-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
          onClick={(e) => e.stopPropagation()} // Prevenir que o clique propague para o item da tarefa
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
          {priority !== undefined && (
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-3 py-1 rounded-md bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
              onClick={(e) => e.stopPropagation()} // Prevenir que o clique propague
            >
              <Flag className={cn("h-4 w-4 mr-1", getPriorityFlagColorClass(priority))} />
              P {priority}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-red-500"
            onClick={handleDeleteClick}
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <DeleteConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        taskTitle={title}
      />
    </>
  );
};

export default TaskItem;