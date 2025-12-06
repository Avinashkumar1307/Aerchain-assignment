import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import {
  Plus,
  Mic,
  LayoutGrid,
  LayoutList,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import Button from './components/ui/Button';
import KanbanBoard from './components/KanbanBoard';
import ListView from './components/ListView';
import FilterBar from './components/FilterBar';
import VoiceInputModal from './components/VoiceInputModal';
import TaskFormModal from './components/TaskFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import { taskAPI } from './services/api';
import toast from 'react-hot-toast';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'

  // Modals state
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // Filters state
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: 'createdAt',
  });

  // Stats
  const [stats, setStats] = useState({
    total: 0,
    byStatus: {},
    byPriority: {},
  });

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, []);

  // Apply filters whenever tasks or filters change
  useEffect(() => {
    applyFilters();
  }, [tasks, filters]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await taskAPI.getTasks();
      setTasks(response.data.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await taskAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const applyFilters = () => {
    let filtered = [...tasks];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(searchLower) ||
          task.description.toLowerCase().includes(searchLower)
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter((task) => task.status === filters.status);
    }

    // Priority filter
    if (filters.priority) {
      filtered = filtered.filter((task) => task.priority === filters.priority);
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'dueDate':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'priority':
          const priorityOrder = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        case 'title':
          return a.title.localeCompare(b.title);
        case 'createdAt':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    setFilteredTasks(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: '',
      priority: '',
      sortBy: 'createdAt',
    });
  };

  const handleTaskCreated = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
    fetchStats();
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) => (task._id === updatedTask._id ? updatedTask : task))
    );
    fetchStats();
  };

  const handleTaskDeleted = (taskId) => {
    setTasks((prev) => prev.filter((task) => task._id !== taskId));
    fetchStats();
  };

  const handleTaskStatusChange = async (taskId, newStatus) => {
    try {
      const response = await taskAPI.updateTask(taskId, { status: newStatus });
      handleTaskUpdated(response.data.data);
      toast.success(`Task moved to ${newStatus}`);
    } catch (error) {
      console.error('Error updating task status:', error);
      toast.error('Failed to update task status');
    }
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleDeleteTask = (task) => {
    setSelectedTask(task);
    setShowDeleteModal(true);
  };

  const handleTaskModalClose = () => {
    setShowTaskModal(false);
    setSelectedTask(null);
  };

  const handleDeleteModalClose = () => {
    setShowDeleteModal(false);
    setSelectedTask(null);
  };

  return (
    <div className="min-h-screen">
      <Toaster position="top-right" />

      {/* Header with Gradient */}
      <header className="bg-gradient-primary shadow-lg sticky top-0 z-40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="animate-fade-in">
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-7 h-7 text-white drop-shadow-lg animate-bounce-gentle" />
                Voice Task Tracker
              </h1>
              <p className="text-xs text-blue-100 mt-0.5 font-medium">
                Manage tasks with voice or manual input
              </p>
            </div>

            <div className="flex items-center gap-2 animate-slide-in">
              <Button
                onClick={() => setShowVoiceModal(true)}
                variant="primary"
                icon={<Mic className="w-4 h-4" />}
                className="bg-white/20 hover:bg-white/30 border-2 border-white/40 backdrop-blur-md shadow-glow text-sm"
              >
                Voice Input
              </Button>
              <Button
                onClick={() => {
                  setSelectedTask(null);
                  setShowTaskModal(true);
                }}
                variant="secondary"
                icon={<Plus className="w-4 h-4" />}
                className="bg-white text-primary-600 hover:bg-white/90 text-sm"
              >
                Add Task
              </Button>
              <Button
                onClick={fetchTasks}
                variant="ghost"
                icon={<RefreshCw className="w-4 h-4" />}
                className="text-white hover:bg-white/20"
              />
            </div>
          </div>

          {/* Stats Bar with Cards */}
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in-up">
            <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-105">
              <div className="text-blue-100 text-[10px] font-semibold uppercase tracking-wider mb-0.5">Total</div>
              <div className="text-2xl font-bold text-white">{tasks.length}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-105">
              <div className="text-blue-100 text-[10px] font-semibold uppercase tracking-wider mb-0.5">To Do</div>
              <div className="text-2xl font-bold text-white">{stats.byStatus['To Do'] || 0}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-105">
              <div className="text-blue-100 text-[10px] font-semibold uppercase tracking-wider mb-0.5">In Progress</div>
              <div className="text-2xl font-bold text-white">{stats.byStatus['In Progress'] || 0}</div>
            </div>
            <div className="bg-success-400/20 backdrop-blur-md rounded-lg p-3 border border-success-300/50 hover:bg-success-400/30 transition-all duration-300 hover:scale-105">
              <div className="text-green-100 text-[10px] font-semibold uppercase tracking-wider mb-0.5">Done</div>
              <div className="text-2xl font-bold text-white">{stats.byStatus['Done'] || 0}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* View Toggle and Filters */}
        <div className="mb-4 space-y-3 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 bg-white rounded-lg border-2 border-gray-200 p-1 shadow-md">
              <button
                onClick={() => setViewMode('kanban')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                  viewMode === 'kanban'
                    ? 'bg-gradient-primary text-white shadow-lg scale-105'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Board
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                  viewMode === 'list'
                    ? 'bg-gradient-primary text-white shadow-lg scale-105'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                List
              </button>
            </div>

            <div className="text-xs font-medium text-gray-700 bg-white px-3 py-1.5 rounded-lg shadow-sm border border-gray-200">
              Showing <span className="text-primary-600 font-bold">{filteredTasks.length}</span> of <span className="font-bold">{tasks.length}</span> tasks
            </div>
          </div>

          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Tasks Display */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="relative">
              <RefreshCw className="w-12 h-12 text-primary-600 animate-spin" />
              <div className="absolute inset-0 bg-primary-400/30 blur-2xl rounded-full"></div>
            </div>
            <p className="text-sm font-medium text-gray-600 mt-4 animate-pulse">Loading tasks...</p>
          </div>
        ) : viewMode === 'kanban' ? (
          <KanbanBoard
            tasks={filteredTasks}
            onTaskEdit={handleEditTask}
            onTaskDelete={handleDeleteTask}
            onTaskStatusChange={handleTaskStatusChange}
          />
        ) : (
          <ListView
            tasks={filteredTasks}
            onTaskEdit={handleEditTask}
            onTaskDelete={handleDeleteTask}
          />
        )}
      </main>

      {/* Modals */}
      <VoiceInputModal
        isOpen={showVoiceModal}
        onClose={() => setShowVoiceModal(false)}
        onTaskCreated={handleTaskCreated}
      />

      <TaskFormModal
        isOpen={showTaskModal}
        onClose={handleTaskModalClose}
        task={selectedTask}
        onTaskSaved={selectedTask ? handleTaskUpdated : handleTaskCreated}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={handleDeleteModalClose}
        task={selectedTask}
        onTaskDeleted={handleTaskDeleted}
      />
    </div>
  );
}

export default App;
