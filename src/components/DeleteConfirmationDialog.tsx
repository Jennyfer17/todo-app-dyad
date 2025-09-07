"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DeleteConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  taskTitle: string;
}

export const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  onOpenChange,
  onConfirm,
  taskTitle,
}) => {
  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[350px] bg-gray-800 text-white border-gray-700 p-6">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-white">Delete Task</DialogTitle>
        </DialogHeader>
        <DialogDescription className="text-gray-300 text-center py-4">
          Are you sure you want to delete this task?
          <br />
          <span className="font-semibold text-white">Task title: {taskTitle}</span>
        </DialogDescription>
        <DialogFooter className="flex sm:justify-between pt-4">
          <DialogClose asChild>
            <Button variant="ghost" className="text-gray-400 hover:text-white">Cancel</Button>
          </DialogClose>
          <Button
            onClick={handleConfirm}
            className="bg-purple-600 hover:bg-purple-700 text-white" // Cor do botão Delete ajustada para roxo
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};