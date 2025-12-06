import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';

const columns = [
  {
    id: 'To Do',
    title: 'To Do',
    color: 'border-gray-400',
    bgColor: 'bg-gray-50',
    headerBg: 'bg-gradient-to-r from-gray-100 to-gray-50',
    textColor: 'text-gray-700'
  },
  {
    id: 'In Progress',
    title: 'In Progress',
    color: 'border-blue-400',
    bgColor: 'bg-blue-50',
    headerBg: 'bg-gradient-to-r from-blue-100 to-blue-50',
    textColor: 'text-blue-700'
  },
  {
    id: 'Done',
    title: 'Done',
    color: 'border-success-400',
    bgColor: 'bg-success-50',
    headerBg: 'bg-gradient-to-r from-success-100 to-success-50',
    textColor: 'text-success-700'
  },
];

const KanbanBoard = ({ tasks, onTaskEdit, onTaskDelete, onTaskStatusChange }) => {
  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const newStatus = destination.droppableId;
    onTaskStatusChange(draggableId, newStatus);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  const getTaskCount = (status) => {
    return getTasksByStatus(status).length;
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
        {columns.map((column, colIndex) => {
          const columnTasks = getTasksByStatus(column.id);

          return (
            <div
              key={column.id}
              className="flex flex-col animate-fade-in-up"
              style={{ animationDelay: `${colIndex * 100}ms` }}
            >
              {/* Column Header */}
              <div
                className={`mb-3 p-3 rounded-lg ${column.headerBg} border-2 ${column.color} shadow-md flex items-center justify-between transform transition-all duration-300 hover:scale-[1.02] relative overflow-hidden`}
              >
                {/* Decorative gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-50"></div>

                <div className="relative z-10">
                  <h2 className={`text-sm font-bold ${column.textColor} flex items-center gap-1.5`}>
                    {column.id === 'To Do' && '📋'}
                    {column.id === 'In Progress' && '⚡'}
                    {column.id === 'Done' && '✅'}
                    {column.title}
                  </h2>
                  <p className="text-[10px] text-gray-600 font-semibold mt-0.5">
                    {getTaskCount(column.id)} {getTaskCount(column.id) === 1 ? 'task' : 'tasks'}
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-full ${column.bgColor} flex items-center justify-center border-2 ${column.color} shadow-sm relative z-10`}>
                  <span className={`text-lg font-bold ${column.textColor}`}>
                    {getTaskCount(column.id)}
                  </span>
                </div>
              </div>

              {/* Droppable Area */}
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 space-y-4 p-4 rounded-xl transition-all duration-300 ${
                      snapshot.isDraggingOver
                        ? `${column.bgColor} border-2 ${column.color} shadow-lg scale-[1.02]`
                        : 'bg-transparent border-2 border-dashed border-gray-200'
                    } min-h-[200px]`}
                  >
                    {columnTasks.length === 0 ? (
                      <div className={`flex flex-col items-center justify-center h-40 text-gray-400 text-xs border-2 border-dashed ${column.color} rounded-lg ${column.bgColor} transition-all duration-300`}>
                        <div className="text-3xl mb-1.5 opacity-30">📋</div>
                        <p className="font-semibold text-sm">No tasks yet</p>
                        <p className="text-[10px] mt-0.5">Drag tasks here</p>
                      </div>
                    ) : (
                      columnTasks.map((task, index) => (
                        <Draggable
                          key={task._id}
                          draggableId={task._id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={provided.draggableProps.style}
                            >
                              <TaskCard
                                task={task}
                                onEdit={onTaskEdit}
                                onDelete={onTaskDelete}
                                isDragging={snapshot.isDragging}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
