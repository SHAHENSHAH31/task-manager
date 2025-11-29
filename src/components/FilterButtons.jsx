import React, { memo } from 'react';
import { useTaskContext } from '../context/TaskContext';

const FilterButtons = memo(() => {
  const { filter, setFilter, stats } = useTaskContext();

  const filters = [
    { value: 'all', label: 'All', count: stats.total },
    { value: 'pending', label: 'Pending', count: stats.pending },
    { value: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200
                      ${filter === f.value ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
        >
          {f.label} <span className="ml-1 text-sm">({f.count})</span>
        </button>
      ))}
    </div>
  );
});

export default FilterButtons;
