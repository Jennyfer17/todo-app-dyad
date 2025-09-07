"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Tag, GraduationCap, Home, Briefcase } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";

interface CategorySelectorProps {
  selectedCategory?: string;
  onSelectCategory: (category: string | undefined) => void;
}

const defaultCategories = [
  { value: "University", label: "University", icon: <GraduationCap className="mr-2 h-4 w-4" /> },
  { value: "Home", label: "Home", icon: <Home className="mr-2 h-4 w-4" /> },
  { value: "Work", label: "Work", icon: <Briefcase className="mr-2 h-4 w-4" /> },
];

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const [open, setOpen] = React.useState(false);
  const [categories, setCategories] = React.useState(defaultCategories);
  const [newCategoryInput, setNewCategoryInput] = React.useState("");

  const handleAddCategory = () => {
    if (newCategoryInput && !categories.some(cat => cat.value.toLowerCase() === newCategoryInput.toLowerCase())) {
      const newCat = { value: newCategoryInput, label: newCategoryInput, icon: <Tag className="mr-2 h-4 w-4" /> };
      setCategories(prev => [...prev, newCat]);
      onSelectCategory(newCategoryInput);
      setNewCategoryInput("");
      setOpen(false);
    }
  };

  const getCategoryIcon = (categoryValue: string) => {
    const cat = categories.find(c => c.value === categoryValue);
    return cat ? cat.icon : <Tag className="mr-2 h-4 w-4" />;
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
        >
          {selectedCategory ? (
            <div className="flex items-center">
              {getCategoryIcon(selectedCategory)}
              {selectedCategory}
            </div>
          ) : (
            <div className="flex items-center text-gray-400">
              <Tag className="mr-2 h-4 w-4" /> Select Category
            </div>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 bg-gray-800 border-gray-700 text-white">
        <Command className="bg-gray-800">
          <CommandInput placeholder="Search category or add new..." className="border-b border-gray-700 placeholder:text-gray-400" />
          <CommandList>
            <CommandEmpty>No category found.</CommandEmpty>
            <CommandGroup>
              {categories.map((category) => (
                <CommandItem
                  key={category.value}
                  value={category.value}
                  onSelect={(currentValue) => {
                    onSelectCategory(currentValue === selectedCategory ? undefined : currentValue);
                    setOpen(false);
                  }}
                  className="aria-selected:bg-gray-700 hover:bg-gray-700"
                >
                  <div className="flex items-center">
                    {category.icon}
                    {category.label}
                  </div>
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      selectedCategory === category.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Add New Category" className="border-t border-gray-700 pt-2">
              <div className="flex items-center p-2">
                <Input
                  placeholder="New category name"
                  value={newCategoryInput}
                  onChange={(e) => setNewCategoryInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCategory();
                    }
                  }}
                  className="flex-grow bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 mr-2"
                />
                <Button onClick={handleAddCategory} className="bg-purple-600 hover:bg-purple-700 text-white">
                  Add
                </Button>
              </div>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};