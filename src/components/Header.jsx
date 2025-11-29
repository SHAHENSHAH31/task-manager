// src/components/Header.jsx
import React, { memo } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

const Header = memo(() => {
  const { darkMode, setDarkMode } = useTaskContext();

  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">Task Manager</h1>
        <p className="text-gray-600 dark:text-gray-400">Stay organized and productive</p>
      </div>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200"
      >
        {darkMode ? <Sun size={24} className="text-yellow-400" /> : <Moon size={24} className="text-gray-700" />}
      </button>
    </div>
  );
});

export default Header;
