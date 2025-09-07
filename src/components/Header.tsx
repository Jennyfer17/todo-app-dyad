"use client";

import React from 'react';
import { Menu } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-background text-foreground">
      <Menu className="h-6 w-6 text-gray-400" />
      <h1 className="text-xl font-semibold">Index</h1>
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="User Avatar" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </header>
  );
};

export default Header;