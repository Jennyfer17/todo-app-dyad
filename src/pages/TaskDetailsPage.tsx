"use client";

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTaskContext } from '@/context/TaskContext';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { X, RefreshCw, Pencil, Clock, MapPin, Flag, Share2, Trash2, GraduationCap, Home, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DeleteConfirmationDialog } from '@/components/DeleteConfirmationDialog';
import { EditTaskDialog } from '@/components/EditTaskDialog'; // Importar o novo diálogo de edição

const TaskDetailsPage: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const navigate = useNavigate();
  const { tasks, toggleComplete, deleteTask, updateTask } = useTaskContext(); // Adicionar updateTask
  const task = tasks.find(t => t.id === taskId);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false); // Estado para controlar o diálogo de edição

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p className="text-xl">Task not found.</p>
        <Button onClick={() => navigate('/')} className="ml-4 bg-purple-600 hover:bg-purple-700">Go Home</Button>
      </div>
    );
  }

  const getCategoryIcon = (category?: 'University' | 'Home' | 'Work') => {
    switch (category) {
      case 'University': return <GraduationCap className="h-5 w-5 text-blue-500" />;
      case 'Home': return <Home className="h-5 w-5 text-green-500" />;
      case 'Work': return <Briefcase className="h-5 w-5 text-purple-500" />;
      default: return null;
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

  const handleDeleteClick = () => {
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    deleteTask(task.id);
    navigate('/'); // Voltar para a página inicial após a exclusão
  };

  const handleEditClick = () => {
    setIsEditDialogOpen(true); // Abrir o diálogo de edição
  };

  const handleSaveEdit = (newTitle: string, newDescription: string) => {
    updateTask(task.id, { title: newTitle, description: newDescription }); // Salvar as alterações
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="text-gray-400 hover:text-white">
          <X className="h-6 w-6" />
        </Button>
        <div className="flex space-x-4">
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
            <RefreshCw className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white" onClick={handleEditClick}>
            <Pencil className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Task Main Info */}
      <div className="flex items-center mb-4">
        <Checkbox
          id={`task-detail-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => toggleComplete(task.id)}
          className="mr-4 border-gray-500 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-6 w-6"
        />
        <div className="flex-grow">
          <h1 className={cn("text-2xl font-bold", task.completed ? "text-gray-400 line-through" : "text-white")}>
            {task.title}
          </h1>
          {task.description && (
            <p className={cn("text-gray-400 mt-1", task.completed ? "line-through" : "")}>
              {task.description}
            </p>
          )}
        </div>
      </div>

      {/* Task Details Sections */}
      <div className="flex-grow space-y-6 mt-8">
        {/* Task Time */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Clock className="h-5 w-5 text-gray-400 mr-3" />
            <span className="text-lg text-gray-300">Task Time :</span>
          </div>
          <Button variant="outline" className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600">
            {task.time}
          </Button>
        </div>

        {/* Task Category */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <MapPin className="h-5 w-5 text-gray-400 mr-3" />
            <span className="text-lg text-gray-300">Task Category :</span>
          </div>
          <Button variant="outline" className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600">
            {getCategoryIcon(task.category)}
            {task.category || 'Default'}
          </Button>
        </div>

        {/* Task Priority */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Flag className="h-5 w-5 text-gray-400 mr-3" />
            <span className="text-lg text-gray-300">Task Priority :</span>
          </div>
          <Button variant="outline" className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600">
            <Flag className={cn("h-4 w-4 mr-1", getPriorityFlagColorClass(task.priority))} />
            {task.priority ? `P ${task.priority}` : 'Default'}
          </Button>
        </div>

        {/* Sub-Task */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Share2 className="h-5 w-5 text-gray-400 mr-3" />
            <span className="text-lg text-gray-300">Sub - Task</span>
          </div>
          <Button variant="outline" className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600">
            Add Sub - Task
          </Button>
        </div>

        {/* Delete Task */}
        <Button
          variant="ghost"
          className="flex items-center justify-start w-full text-red-500 hover:bg-gray-800 hover:text-red-400 px-0"
          onClick={handleDeleteClick}
        >
          <Trash2 className="h-5 w-5 mr-3" />
          <span className="text-lg">Delete Task</span>
        </Button>
      </div>

      {/* Edit Task Button */}
      <div className="mt-8">
        <Button className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold rounded-lg" onClick={handleEditClick}>
          Edit Task
        </Button>
      </div>

      <DeleteConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        taskTitle={task.title}
      />

      <EditTaskDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleSaveEdit}
        currentTitle={task.title}
        currentDescription={task.description}
      />
    </div>
  );
};

export default TaskDetailsPage;