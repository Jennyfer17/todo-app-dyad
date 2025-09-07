"use client";

import React, { useState } from 'react';
import { MadeWithDyad } from "@/components/made-with-dyad";
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import FilterDropdown from '@/components/FilterDropdown';
import TaskItem from '@/components/TaskItem';
import BottomNavigation from '@/components/BottomNavigation';
import AddTaskButton from '@/components/AddTaskButton';
import AddTaskSheetContent from '@/components/AddTaskSheetContent';
import { Drawer } from '@/components/ui/drawer';
import EmptyState from '@/components/EmptyState';
import { useTaskContext } from '@/context/TaskContext'; // Importar o contexto

const Index: React.FC = () => {
  const { tasks, addTask, toggleComplete, deleteTask } = useTaskContext(); // Usar o contexto
  const [isAddTaskSheetOpen, setIsAddTaskSheetOpen] = useState(false);

  const handleAddTask = (title: string, description: string, dateTime?: Date, priority?: number) => {
    addTask(title, description, dateTime, priority);
  };

  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white pb-20">
      <Header />
      <div className="flex-grow p-4">
        <SearchBar />
        <div className="mt-6 mb-4 flex justify-between items-center">
          <FilterDropdown label="Today" />
        </div>

        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="space-y-3">
              {activeTasks.map(task => (
                <TaskItem
                  key={task.id}
                  {...task}
                  onToggleComplete={() => toggleComplete(task.id)}
                  onDeleteTask={deleteTask}
                />
              ))}
            </div>

            {completedTasks.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center gap-2 mb-4">
                  <FilterDropdown label="Completed" />
                </div>
                <div className="space-y-3">
                  {completedTasks.map(task => (
                    <TaskItem
                      key={task.id}
                      {...task}
                      onToggleComplete={() => toggleComplete(task.id)}
                      onDeleteTask={deleteTask}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      
      <Drawer open={isAddTaskSheetOpen} onOpenChange={setIsAddTaskSheetOpen}>
        <AddTaskButton onClick={() => setIsAddTaskSheetOpen(true)} />
        <AddTaskSheetContent
          onOpenChange={setIsAddTaskSheetOpen}
          onAddTask={handleAddTask}
        />
      </Drawer>

      <BottomNavigation />
      <MadeWithDyad />
    </div>
  );
};

export default Index;