"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Flag } from "lucide-react";

interface PriorityPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPrioritySelect: (priority: number | undefined) => void;
  initialPriority?: number;
}

export const PriorityPickerDialog: React.FC<PriorityPickerDialogProps> = ({
  open,
  onOpenChange,
  onPrioritySelect,
  initialPriority,
}) => {
  const [selectedPriority, setSelectedPriority] = React.useState<number | undefined>(initialPriority);

  React.useEffect(() => {
    if (open) {
      setSelectedPriority(initialPriority);
    }
  }, [open, initialPriority]);

  const handleSave = () => {
    onPrioritySelect(selectedPriority);
    onOpenChange(false);
  };

  const priorities = [1, 2, 3, 4]; // Example priorities

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return "text-red-500";
      case 2: return "text-orange-500";
      case 3: return "text-yellow-500";
      case 4: return "text-green-500";
      default: return "text-gray-400";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[350px] bg-gray-800 text-white border-gray-700 p-6">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-white">Task Priority</DialogTitle> {/* Título atualizado aqui */}
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
          {priorities.map((p) => (
            <Button
              key={p}
              variant="outline"
              className={cn(
                "flex items-center justify-center gap-2 h-12 text-lg",
                "bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:text-white",
                selectedPriority === p && "bg-blue-600 border-blue-600 text-white hover:bg-blue-700"
              )}
              onClick={() => setSelectedPriority(p)}
            >
              <Flag className={cn("h-5 w-5", getPriorityColor(p))} />
              Priority {p}
            </Button>
          ))}
        </div>
        <DialogFooter className="flex sm:justify-between pt-4">
          <DialogClose asChild>
            <Button variant="ghost" className="text-gray-400 hover:text-white">Cancel</Button>
          </DialogClose>
          <Button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};