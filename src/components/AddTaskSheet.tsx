"use client";

import React, { useState } from 'react';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Clock, Tag, Flag, Send } from 'lucide-react';

interface AddTaskSheetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAddTask: (title: string, description: string) => void;
}

const AddTaskSheet: React.FC<AddTaskSheetProps> = ({ isOpen, onOpenChange, onAddTask }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');

  const handleSubmit = () => {
    if (taskTitle.trim()) {
      onAddTask(taskTitle, taskDescription);
      setTaskTitle('');
      setTaskDescription('');
      onOpenChange(false); // Close the sheet after adding
    }
  };

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent className="bg-gray-800 text-white border-t border-gray-700 rounded-t-[10px] h-auto max-h-[90vh] mt-24">
        <div className="mx-auto w-full max-w-md">
          <DrawerHeader className="text-left p-4">
            <DrawerTitle className="text-2xl font-bold">Add Task</DrawerTitle>
            <DrawerDescription className="sr-only">Add a new task with title and description.</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 pb-0">
            <Input
              placeholder="Do math homework"
              className="mb-4 bg-gray-700 border-none text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
            <Textarea
              placeholder="Do chapter 2 to 5 for next week"
              className="mb-4 bg-gray-700 border-none text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 min-h-[80px]"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
            />
            <div className="flex justify-between items-center mb-4">
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                  <Clock className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                  <Tag className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                  <Flag className="h-5 w-5" />
                </Button>
              </div>
              <Button
                size="icon"
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full"
                onClick={handleSubmit}
                disabled={!taskTitle.trim()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default AddTaskSheet;