"use client";

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import TaskDetailsPage from './pages/TaskDetailsPage';
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <Router>
      <TaskProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/task/:taskId" element={<TaskDetailsPage />} />
        </Routes>
      </TaskProvider>
    </Router>
  );
}

export default App;