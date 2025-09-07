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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface EditTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (newTitle: string, newDescription: string) => void;
  currentTitle: string;
  currentDescription?: string;
}

export const EditTaskDialog: React.FC<EditTaskDialogProps> = ({
  open,
  onOpenChange,
  onSave,
  currentTitle,
  currentDescription,
}) => {
  const [newTitle, setNewTitle] = React.useState(currentTitle);
  const [newDescription, setNewDescription] = React.useState(currentDescription || "");

  React.useEffect(() => {
    if (open) {
      setNewTitle(currentTitle);
      setNewDescription(currentDescription || "");
    }
  }, [open, currentTitle, currentDescription]);

  const handleSave = () => {
    onSave(newTitle, newDescription);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[350px] bg-gray-800 text-white border-gray-700 p-6">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-white">Edit Task title</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Input
            id="title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="col-span-3 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
          />
          <Textarea
            id="description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="col-span-3 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 min-h-[80px]"
            placeholder="Add a description (optional)"
          />
        </div>
        <DialogFooter className="flex sm:justify-between pt-4">
          <DialogClose asChild>
            <Button variant="ghost" className="text-gray-400 hover:text-white">Cancel</Button>
          </DialogClose>
          <Button
            onClick={handleSave}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Edit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};