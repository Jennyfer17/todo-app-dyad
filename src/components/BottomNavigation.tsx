"use client";

import React from 'react';
import { Home, CalendarDays, Timer, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active }) => (
  <Button
    variant="ghost"
    className={`flex flex-col items-center gap-1 p-2 ${
      active ? 'text-blue-500' : 'text-gray-400 hover:text-white'
    }`}
  >
    {icon}
    <span className="text-xs">{label}</span>
  </Button>
);

const BottomNavigation: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 p-2 flex justify-around items-center h-16 z-50">
      <NavItem icon={<Home className="h-5 w-5" />} label="Index" active />
      <NavItem icon={<CalendarDays className="h-5 w-5" />} label="Calendar" />
      {/* Placeholder for the Add Task Button, it will be positioned above this nav */}
      <div className="w-16"></div> 
      <NavItem icon={<Timer className="h-5 w-5" />} label="Focuse" />
      <NavItem icon={<User className="h-5 w-5" />} label="Profile" />
    </nav>
  );
};

export default BottomNavigation;