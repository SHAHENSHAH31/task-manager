
import React from 'react';
import { TaskProvider, useTaskContext } from './context/TaskContext';
import TaskInput from './components/TaskInput';
import FilterButtons from './components/FilterButtons';
import TaskList from './components/TaskList';
import Header from './components/Header';

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

const AppContent = () => {
  const { darkMode } = useTaskContext(); //  use hook here directly

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Header />
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 transition-colors duration-300">
            <TaskInput />
            <FilterButtons />
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
};
