"use client";

import React, { useState } from 'react';
import {
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CalendarIcon, Flag } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CategorySelector } from './CategorySelector'; // Importar o CategorySelector

interface AddTaskSheetContentProps {
  onOpenChange: (open: boolean) => void;
  onAddTask: (title: string, description: string, dateTime?: Date, priority?: number, category?: string) => void; // Adicionado category
}

const AddTaskSheetContent: React.FC<AddTaskSheetContentProps> = ({ onOpenChange, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string>('');
  const [priority, setPriority] = useState<number | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined); // Estado para a categoria

  const handleSaveTask = () => {
    if (title.trim()) {
      let dateTime: Date | undefined = undefined;
      if (date) {
        dateTime = new Date(date);
        if (time) {
          const [hours, minutes] = time.split(':').map(Number);
          dateTime.setHours(hours, minutes);
        }
      }
      onAddTask(title, description, dateTime, priority, selectedCategory); // Passar a categoria
      onOpenChange(false);
      setTitle('');
      setDescription('');
      setDate(undefined);
      setTime('');
      setPriority(undefined);
      setSelectedCategory(undefined); // Resetar a categoria
    }
  };

  return (
    <DrawerContent className="bg-gray-800 text-white border-gray-700">
      <DrawerHeader className="text-center">
        <DrawerTitle className="text-2xl font-bold text-white">Add New Task</DrawerTitle>
        <DrawerDescription className="text-gray-400">
          Fill in the details to add a new task.
        </DrawerDescription>
      </DrawerHeader>
      <div className="p-4 space-y-4">
        <div>
          <Label htmlFor="title" className="text-gray-300">Task Title</Label>
          <Input
            id="title"
            placeholder="e.g., Do Math Homework"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
          />
        </div>
        <div>
          <Label htmlFor="description" className="text-gray-300">Description</Label>
          <Textarea
            id="description"
            placeholder="Add a description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 min-h-[80px]"
          />
        </div>
        <div className="flex space-x-4">
          <div className="flex-1">
            <Label htmlFor="date" className="text-gray-300">Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal mt-1 bg-gray-700 border-gray-600 text-white hover:bg-gray-600",
                    !date && "text-gray-400"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-gray-800 border-gray-700">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="text-white"
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="flex-1">
            <Label htmlFor="time" className="text-gray-300">Time</Label>
            <Input
              id="time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="priority" className="text-gray-300">Priority</Label>
          <Select onValueChange={(value) => setPriority(Number(value))} value={priority?.toString()}>
            <SelectTrigger className="w-full mt-1 bg-gray-700 border-gray-600 text-white hover:bg-gray-600">
              <Flag className="mr-2 h-4 w-4 text-gray-400" />
              <SelectValue placeholder="Select Priority" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700 text-white">
              <SelectItem value="1">P 1 (High)</SelectItem>
              <SelectItem value="2">P 2 (Medium)</SelectItem>
              <SelectItem value="3">P 3 (Low)</SelectItem>
              <SelectItem value="4">P 4 (Lowest)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="category" className="text-gray-300">Category</Label>
          <CategorySelector selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        </div>
      </div>
      <DrawerFooter className="flex-row justify-between p-4">
        <DrawerClose asChild>
          <Button variant="outline" className="flex-1 bg-gray-700 border-gray-600 text-white hover:bg-gray-600">
            Cancel
          </Button>
        </DrawerClose>
        <Button onClick={handleSaveTask} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white">
          Save Task
        </Button>
      </DrawerFooter>
    </DrawerContent>
  );
};

export default AddTaskSheetContent;