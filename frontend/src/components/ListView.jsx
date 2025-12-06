import React from 'react';
import TaskCard from './TaskCard';
import { LayoutList } from 'lucide-react';

const ListView = ({ tasks, onTaskEdit, onTaskDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="relative">
          <LayoutList className="w-20 h-20 text-gray-300 mb-4 animate-bounce-gentle" />
          <div className="absolute inset-0 bg-primary-400/20 blur-3xl rounded-full"></div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">No tasks found</h3>
        <p className="text-sm text-gray-600 max-w-md">
          Create a task to get started or adjust your filters
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task, index) => (
        <div
          key={task._id}
          className="animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <TaskCard
            task={task}
            onEdit={onTaskEdit}
            onDelete={onTaskDelete}
          />
        </div>
      ))}
    </div>
  );
};

export default ListView;
