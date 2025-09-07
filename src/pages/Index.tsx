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
import { format } from 'date-fns';
import EmptyState from '@/components/EmptyState';

interface Task {
  id: string;
  title: string;
  time: string;
  category?: 'University' | 'Home' | 'Work';
  priority?: number;
  completed: boolean;
  description?: string;
  dateTime?: Date;
}

const Index: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Do Math Homework', time: 'Today At 16:45', category: 'University', priority: 1, completed: false, description: 'Do chapter 2 to 5 for next week', dateTime: new Date() },
    { id: '2', title: 'Tack out dogs', time: 'Today At 18:20', category: 'Home', priority: 2, completed: false, description: 'Walk the dogs for 30 minutes', dateTime: new Date() },
    { id: '3', title: 'Business meeting with CEO', time: 'Today At 08:15', category: 'Work', priority: 3, completed: false, description: 'Prepare presentation slides', dateTime: new Date() },
    { id: '4', title: 'Buy Grocery', time: 'Today At 16:45', completed: true, description: 'Milk, eggs, bread, vegetables', dateTime: new Date() },
  ]);
  const [isAddTaskSheetOpen, setIsAddTaskSheetOpen] = useState(false);

  const handleToggleComplete = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  const handleAddTask = (title: string, description: string, dateTime?: Date, priority?: number) => {
    const newTask: Task = {
      id: String(Date.now()),
      title,
      description,
      time: dateTime ? format(dateTime, "PPP 'at' h:mm a") : 'No time set',
      completed: false,
      dateTime: dateTime,
      priority: priority,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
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
                  onToggleComplete={() => handleToggleComplete(task.id)}
                  onDeleteTask={handleDeleteTask} // Passar a função de exclusão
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
                      onToggleComplete={() => handleToggleComplete(task.id)}
                      onDeleteTask={handleDeleteTask} // Passar a função de exclusão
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