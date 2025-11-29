// TaskContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

// Custom Hook for Local Storage
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
};

// Task Context
const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);

  const addTask = useCallback((text) => {
    const newTask = { id: Date.now(), text, completed: false, createdAt: new Date().toISOString() };
    setTasks(prev => [...prev, newTask]);
  }, [setTasks]);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, [setTasks]);

  const reorderTasks = useCallback((start, end) => {
    setTasks(prev => {
      const result = Array.from(prev);
      const [removed] = result.splice(start, 1);
      result.splice(end, 0, removed);
      return result;
    });
  }, [setTasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter(t => t.completed);
    if (filter === 'pending') return tasks.filter(t => !t.completed);
    return tasks;
  }, [tasks, filter]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  }), [tasks]);

  return (
    <TaskContext.Provider value={{
      tasks: filteredTasks,
      allTasks: tasks,
      filter,
      setFilter,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      darkMode,
      setDarkMode,
      stats
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTaskContext must be used within TaskProvider');
  return context;
};
