// src/components/TaskInput.jsx
import React, { useState, useCallback, memo } from 'react';
import { Plus } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

const TaskInput = memo(() => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useTaskContext();

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return setError('Task cannot be empty');
    if (trimmed.length < 3) return setError('Task must be at least 3 characters');
    addTask(trimmed);
    setInput('');
    setError('');
  }, [input, addTask]);

  const handleChange = useCallback((e) => {
    setInput(e.target.value);
    if (error) setError('');
  }, [error]);

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          value={input}
          onChange={handleChange}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-200"
        />
        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center gap-2 transition-all duration-200"
        >
          <Plus size={20} />
          Add
        </button>
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
});

export default TaskInput;
