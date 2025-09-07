"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { format } from 'date-fns';

interface Task {
  id: string;
  title: string;
  time: string;
  category?: string; // Alterado para string para permitir categorias personalizadas
  priority?: number;
  completed: boolean;
  description?: string;
  dateTime?: Date;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (title: string, description: string, dateTime?: Date, priority?: number, category?: string) => void; // Adicionado category
  toggleComplete: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updatedFields: Partial<Task>) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Do Math Homework', time: 'Today At 16:45', category: 'University', priority: 1, completed: false, description: 'Do chapter 2 to 5 for next week', dateTime: new Date() },
    { id: '2', title: 'Tack out dogs', time: 'Today At 18:20', category: 'Home', priority: 2, completed: false, description: 'Walk the dogs for 30 minutes', dateTime: new Date() },
    { id: '3', title: 'Business meeting with CEO', time: 'Today At 08:15', category: 'Work', priority: 3, completed: false, description: 'Prepare presentation slides', dateTime: new Date() },
    { id: '4', title: 'Buy Grocery', time: 'Today At 16:45', completed: true, description: 'Milk, eggs, bread, vegetables', dateTime: new Date() },
  ]);

  const addTask = (title: string, description: string, dateTime?: Date, priority?: number, category?: string) => {
    const newTask: Task = {
      id: String(Date.now()),
      title,
      description,
      time: dateTime ? format(dateTime, "PPP 'at' h:mm a") : 'No time set',
      completed: false,
      dateTime: dateTime,
      priority: priority,
      category: category, // Atribuir a categoria
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const toggleComplete = (id: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  const updateTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, ...updatedFields } : task
      )
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleComplete, deleteTask, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};