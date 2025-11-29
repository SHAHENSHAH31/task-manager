// src/components/TaskItem.jsx
import React, { memo } from 'react';
import { Trash2, Check, GripVertical } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

const TaskItem = memo(({ task }) => {
  const { toggleTask, deleteTask } = useTaskContext();

  return (
    <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-gray-200 dark:border-gray-600 shadow-sm">
      <button
        className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
                    ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 dark:border-gray-500'}`}
        onClick={() => toggleTask(task.id)}
      >
        {task.completed && <Check size={16} className="text-white" />}
      </button>

      <span className={`${task.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-gray-200'} flex-1`}>
        {task.text}
      </span>

      <button onClick={() => deleteTask(task.id)} className="text-red-500 hover:text-red-700">
        <Trash2 size={18} />
      </button>
    </div>
  );
});

export default TaskItem;
