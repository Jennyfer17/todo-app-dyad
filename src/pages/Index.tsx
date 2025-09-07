"use client";

import React, { useState } from 'react';
import { MadeWithDyad } from "@/components/made-with-dyad";
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import FilterDropdown from '@/components/FilterDropdown';
import TaskItem from '@/components/TaskItem';
import BottomNavigation from '@/components/BottomNavigation';
import AddTaskButton from '@/components/AddTaskButton';
import AddTaskSheetContent from '@/components/AddTaskSheetContent'; // Import the renamed component
import { Drawer } from '@/components/ui/drawer'; // Import Drawer

interface Task {
  id: string;
  title: string;
  time: string;
  category?: 'University' | 'Home' | 'Work';
  priority?: number;
  completed: boolean;
  description?: string;
}

const Index: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Do Math Homework', time: 'Today At 16:45', category: 'University', priority: 1, completed: false, description: 'Do chapter 2 to 5 for next week' },
    { id: '2', title: 'Tack out dogs', time: 'Today At 18:20', category: 'Home', priority: 2, completed: false, description: 'Walk the dogs for 30 minutes' },
    { id: '3', title: 'Business meeting with CEO', time: 'Today At 08:15', category: 'Work', priority: 3, completed: false, description: 'Prepare presentation slides' },
    { id: '4', title: 'Buy Grocery', time: 'Today At 16:45', completed: true, description: 'Milk, eggs, bread, vegetables' },
  ]);
  const [isAddTaskSheetOpen, setIsAddTaskSheetOpen] = useState(false);

  const handleToggleComplete = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = (title: string, description: string) => {
    const newTask: Task = {
      id: String(Date.now()), // Simple unique ID
      title,
      description,
      time: 'Today', // Default for now
      completed: false,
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

        <div className="space-y-3">
          {activeTasks.map(task => (
            <TaskItem
              key={task.id}
              {...task}
              onToggleComplete={() => handleToggleComplete(task.id)}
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
                />
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Correct Drawer implementation */}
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