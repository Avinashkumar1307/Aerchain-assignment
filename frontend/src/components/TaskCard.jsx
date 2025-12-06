import React from 'react';
import { Calendar, Clock, Trash2, Edit } from 'lucide-react';
import {
  formatRelativeDate,
  isOverdue,
  getPriorityBadge,
  truncate,
} from '../utils/helpers';

const TaskCard = ({ task, onEdit, onDelete, isDragging = false }) => {
  const overdue = isOverdue(task.dueDate) && task.status !== 'Done';

  return (
    <div
      className={`card p-3 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 animate-fade-in-up relative overflow-hidden group ${
        isDragging ? 'opacity-50 rotate-2 scale-105' : ''
      } ${overdue ? 'border-l-4 border-l-red-500 shadow-red-100' : ''}`}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 via-primary-50/0 to-accent-50/0 group-hover:from-primary-50/30 group-hover:to-accent-50/30 transition-all duration-500 pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Priority Badge */}
        <div className="flex items-start justify-between mb-2">
          <span className={`${getPriorityBadge(task.priority)} text-[10px] transform hover:scale-110 transition-transform`}>
            {task.priority}
          </span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
              }}
              className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-all duration-200 hover:scale-110 active:scale-95"
              title="Edit task"
            >
              <Edit className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task);
              }}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all duration-200 hover:scale-110 active:scale-95"
              title="Delete task"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 mb-1.5 text-sm leading-tight">{task.title}</h3>

        {/* Description */}
        {task.description && (
          <p className="text-xs text-gray-600 mb-2.5 leading-relaxed line-clamp-2">
            {truncate(task.description, 80)}
          </p>
        )}

        {/* Due Date */}
        {task.dueDate && (
          <div
            className={`flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md w-fit ${
              overdue
                ? 'text-red-600 font-semibold bg-red-50 animate-pulse'
                : 'text-gray-600 bg-gray-50'
            }`}
          >
            {overdue ? (
              <Clock className="w-3 h-3" />
            ) : (
              <Calendar className="w-3 h-3" />
            )}
            <span>{formatRelativeDate(task.dueDate)}</span>
          </div>
        )}

        {/* Voice Transcript Indicator */}
        {task.voiceTranscript && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <span className="text-[10px] text-gray-500 flex items-center gap-1 bg-purple-50 px-2 py-1 rounded-full w-fit">
              <svg
                className="w-3 h-3 text-purple-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-semibold text-purple-700">Voice</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
