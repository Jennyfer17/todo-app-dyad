"use client";

import * as React from "react";
import { format, setHours, setMinutes, getHours, getMinutes } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface DateTimePickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDateTimeSelect: (dateTime: Date | undefined) => void;
  initialDateTime?: Date;
}

type PickerView = 'date' | 'time';

export const DateTimePickerDialog: React.FC<DateTimePickerDialogProps> = ({
  open,
  onOpenChange,
  onDateTimeSelect,
  initialDateTime,
}) => {
  const [view, setView] = React.useState<PickerView>('date');
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(initialDateTime);
  const [selectedHour, setSelectedHour] = React.useState<number>(() => {
    if (initialDateTime) {
      const h = getHours(initialDateTime);
      return h === 0 ? 12 : (h > 12 ? h - 12 : h); // Convert 24h to 12h format
    }
    return 12; // Default to 12 AM
  });
  const [selectedMinute, setSelectedMinute] = React.useState<number>(initialDateTime ? getMinutes(initialDateTime) : 0);
  const [ampm, setAmpm] = React.useState<'AM' | 'PM'>(initialDateTime ? (getHours(initialDateTime) >= 12 ? 'PM' : 'AM') : 'AM');

  React.useEffect(() => {
    if (open) {
      setView('date'); // Reset to date view when dialog opens
      setSelectedDate(initialDateTime);
      if (initialDateTime) {
        const h = getHours(initialDateTime);
        setSelectedHour(h === 0 ? 12 : (h > 12 ? h - 12 : h));
        setSelectedMinute(getMinutes(initialDateTime));
        setAmpm(h >= 12 ? 'PM' : 'AM');
      } else {
        const now = new Date();
        const h = getHours(now);
        setSelectedHour(h === 0 ? 12 : (h > 12 ? h - 12 : h));
        setSelectedMinute(getMinutes(now));
        setAmpm(h >= 12 ? 'PM' : 'AM');
      }
    }
  }, [open, initialDateTime]);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
      setView('time');
    }
  };

  const handleTimeSave = () => {
    if (selectedDate) {
      let finalHour = selectedHour;
      if (ampm === 'PM' && finalHour !== 12) { // 1-11 PM -> 13-23
        finalHour += 12;
      } else if (ampm === 'AM' && finalHour === 12) { // 12 AM -> 00
        finalHour = 0;
      }
      
      let finalDateTime = setHours(selectedDate, finalHour);
      finalDateTime = setMinutes(finalDateTime, selectedMinute);
      onDateTimeSelect(finalDateTime);
      onOpenChange(false);
    }
  };

  const renderCalendar = () => (
    <>
      <DialogHeader className="text-center">
        <DialogTitle className="text-xl font-bold text-white">Select Date</DialogTitle>
      </DialogHeader>
      <div className="flex justify-center p-4">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleDateSelect}
          initialFocus
          className="rounded-md border bg-gray-800 text-white border-gray-700"
          classNames={{
            months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
            month: "space-y-4",
            caption: "flex justify-center pt-1 relative items-center",
            caption_label: "text-sm font-medium text-white",
            nav: "space-x-1 flex items-center",
            nav_button: cn(
              "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 text-white"
            ),
            nav_button_previous: "absolute left-1",
            nav_button_next: "absolute right-1",
            table: "w-full border-collapse space-y-1",
            head_row: "flex",
            head_cell: "text-gray-400 rounded-md w-9 font-normal text-[0.8rem]",
            row: "flex w-full mt-2",
            cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-range-start)]:rounded-l-md [&:has([aria-selected])]:bg-gray-700 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
            day: cn(
              "h-9 w-9 p-0 font-normal aria-selected:opacity-100 text-white",
              "hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white",
              "data-[selected]:bg-blue-600 data-[selected]:text-white data-[selected]:hover:bg-blue-700 data-[selected]:hover:text-white",
              "data-[today]:bg-gray-600 data-[today]:text-white",
              "data-[disabled]:text-gray-500 data-[disabled]:opacity-50",
              "data-[range-start]:rounded-l-md data-[range-end]:rounded-r-md"
            ),
            day_range_end: "day-range-end",
            day_selected:
              "bg-blue-600 text-white hover:bg-blue-700 hover:text-white focus:bg-blue-700 focus:text-white",
            day_today: "bg-gray-600 text-white",
            day_outside: "text-gray-500 opacity-50",
            day_disabled: "text-gray-500 opacity-50",
            day_range_middle:
              "aria-selected:bg-gray-700 aria-selected:text-white",
            day_hidden: "invisible",
          }}
          components={{
            IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
            IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
          }}
        />
      </div>
      <DialogFooter className="flex sm:justify-between p-4">
        <DialogClose asChild>
          <Button variant="ghost" className="text-gray-400 hover:text-white">Cancel</Button>
        </DialogClose>
        <Button
          onClick={() => selectedDate && setView('time')}
          disabled={!selectedDate}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Choose Time
        </Button>
      </DialogFooter>
    </>
  );

  const renderTimePicker = () => {
    const hours = Array.from({ length: 12 }, (_, i) => i + 1); // 1-12
    const minutes = Array.from({ length: 60 }, (_, i) => i); // 0-59

    const handleHourChange = (hour: number) => {
      setSelectedHour(hour);
    };

    const handleMinuteChange = (minute: number) => {
      setSelectedMinute(minute);
    };

    const handleAmpmChange = (value: 'AM' | 'PM') => {
      setAmpm(value);
    };

    const formatTimeValue = (value: number) => value.toString().padStart(2, '0');

    return (
      <>
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-white">Choose Time</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center items-center p-4 space-x-2">
          <div className="flex flex-col items-center">
            <ScrollArea className="h-40 w-16 rounded-md border border-gray-700 bg-gray-700">
              <div className="p-2">
                {hours.map((h) => (
                  <div
                    key={`hour-${h}`}
                    className={cn(
                      "py-1 text-center text-lg cursor-pointer",
                      selectedHour === h ? "text-blue-500 font-bold" : "text-gray-400 hover:text-white"
                    )}
                    onClick={() => handleHourChange(h)}
                  >
                    {formatTimeValue(h)}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <span className="text-2xl font-bold text-white">:</span>
          <div className="flex flex-col items-center">
            <ScrollArea className="h-40 w-16 rounded-md border border-gray-700 bg-gray-700">
              <div className="p-2">
                {minutes.map((m) => (
                  <div
                    key={`minute-${m}`}
                    className={cn(
                      "py-1 text-center text-lg cursor-pointer",
                      selectedMinute === m ? "text-blue-500 font-bold" : "text-gray-400 hover:text-white"
                    )}
                    onClick={() => handleMinuteChange(m)}
                  >
                    {formatTimeValue(m)}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Button
              variant="outline"
              className={cn(
                "w-16 h-16 text-lg",
                ampm === 'AM' ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white"
              )}
              onClick={() => handleAmpmChange('AM')}
            >
              AM
            </Button>
            <Button
              variant="outline"
              className={cn(
                "w-16 h-16 text-lg",
                ampm === 'PM' ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white"
              )}
              onClick={() => handleAmpmChange('PM')}
            >
              PM
            </Button>
          </div>
        </div>
        <DialogFooter className="flex sm:justify-between p-4">
          <Button variant="ghost" className="text-gray-400 hover:text-white" onClick={() => setView('date')}>
            Back
          </Button>
          <Button
            onClick={handleTimeSave}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Save
          </Button>
        </DialogFooter>
      </>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-gray-800 text-white border-gray-700 p-0">
        {view === 'date' ? renderCalendar() : renderTimePicker()}
      </DialogContent>
    </Dialog>
  );
};