"use client";

import React, { useState } from 'react';
import {
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Clock, Tag, Flag, Send } from 'lucide-react';
import { DateTimePickerDialog } from '@/components/DateTimePickerDialog';
import { PriorityPickerDialog } from '@/components/PriorityPickerDialog'; // Importar o novo componente
import { format } from 'date-fns';

interface AddTaskSheetContentProps {
  onOpenChange: (open: boolean) => void;
  onAddTask: (title: string, description: string, dateTime?: Date, priority?: number) => void; // Adicionar parâmetro priority
}

const AddTaskSheetContent: React.FC<AddTaskSheetContentProps> = ({ onOpenChange, onAddTask }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [isDateTimePickerOpen, setIsDateTimePickerOpen] = useState(false);
  const [selectedTaskDateTime, setSelectedTaskDateTime] = useState<Date | undefined>(undefined);
  const [isPriorityPickerOpen, setIsPriorityPickerOpen] = useState(false); // Estado para o seletor de prioridade
  const [selectedTaskPriority, setSelectedTaskPriority] = useState<number | undefined>(undefined); // Estado para a prioridade selecionada

  const handleSubmit = () => {
    if (taskTitle.trim()) {
      onAddTask(taskTitle, taskDescription, selectedTaskDateTime, selectedTaskPriority); // Passar dateTime e priority
      setTaskTitle('');
      setTaskDescription('');
      setSelectedTaskDateTime(undefined);
      setSelectedTaskPriority(undefined); // Resetar prioridade
      onOpenChange(false);
    }
  };

  const handleDateTimeSelect = (dateTime: Date | undefined) => {
    setSelectedTaskDateTime(dateTime);
  };

  const handlePrioritySelect = (priority: number | undefined) => {
    setSelectedTaskPriority(priority);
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
          {selectedTaskDateTime && (
            <p className="text-sm text-gray-400 mb-2">
              Selected Date/Time: {format(selectedTaskDateTime, "PPP 'at' h:mm a")}
            </p>
          )}
          {selectedTaskPriority !== undefined && (
            <p className="text-sm text-gray-400 mb-2">
              Selected Priority: <span className={getPriorityColorClass(selectedTaskPriority)}>Priority {selectedTaskPriority}</span>
            </p>
          )}
          <div className="flex justify-between items-center mb-4">
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white" onClick={() => setIsDateTimePickerOpen(true)}>
                <Clock className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <Tag className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white" onClick={() => setIsPriorityPickerOpen(true)}>
                <Flag className={`h-5 w-5 ${getPriorityColorClass(selectedTaskPriority)}`} />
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

      <DateTimePickerDialog
        open={isDateTimePickerOpen}
        onOpenChange={setIsDateTimePickerOpen}
        onDateTimeSelect={handleDateTimeSelect}
        initialDateTime={selectedTaskDateTime}
      />

      <PriorityPickerDialog
        open={isPriorityPickerOpen}
        onOpenChange={setIsPriorityPickerOpen}
        onPrioritySelect={handlePrioritySelect}
        initialPriority={selectedTaskPriority}
      />
    </DrawerContent>
  );
};

export default AddTaskSheetContent;