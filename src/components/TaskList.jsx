// src/components/TaskList.jsx
import React, { memo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';

const TaskList = memo(() => {
  const { tasks } = useTaskContext();

  if (tasks.length === 0) return <p className="text-center text-gray-500 dark:text-gray-400 py-12">No tasks yet.</p>;

  return (
    <div className="space-y-3">
      {tasks.map(task => <TaskItem key={task.id} task={task} />)}
    </div>
  );
});

export default TaskList;
