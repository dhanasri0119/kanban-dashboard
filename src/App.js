import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import useLocalStorage from './useLocalStorage.js';
import Column from './components/Column.js';
import AddEditTaskModal from './components/AddEditTaskModal.js';
import './App.css'; // Import the new CSS file

export default function App() {
  const [tasks, setTasks] = useLocalStorage('kanban-tasks', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');
  const [isDarkMode, setIsDarkMode] = useLocalStorage('kanban-dark-mode', false);

  const draggedCardId = useRef(null);
  const draggedFromColumn = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleOpenModal = useCallback(() => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setTaskToEdit(null);
  }, []);

  const handleAddEditTask = useCallback((task) => {
    setTasks(prevTasks => {
      if (taskToEdit) {
        return prevTasks.map(t => (t.id === task.id ? task : t));
      } else {
        return [...prevTasks, task];
      }
    });
    handleCloseModal();
  }, [setTasks, taskToEdit, handleCloseModal]);

  const handleEditTask = useCallback((task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  }, []);

  const handleDeleteTask = useCallback((id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }, [setTasks]);

  const handleDragStart = useCallback((e, id, columnId) => {
    draggedCardId.current = id;
    draggedFromColumn.current = columnId;
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e, newColumnId) => {
    e.preventDefault();
    if (!draggedCardId.current) return;

    const droppedCardId = draggedCardId.current;
    const fromColumnId = draggedFromColumn.current;

    if (fromColumnId === newColumnId) return;

    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === droppedCardId ? { ...task, column: newColumnId } : task
      )
    );

    draggedCardId.current = null;
    draggedFromColumn.current = null;
  }, [setTasks]);

  const filteredTasks = useMemo(() => {
    let result = tasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filterPriority !== 'All') {
      result = result.filter(task => task.priority === filterPriority);
    }
    return result;
  }, [tasks, searchQuery, filterPriority]);

  const columns = useMemo(() => ({
    'to-do': { title: 'To Do', cards: filteredTasks.filter(t => t.column === 'to-do') },
    'in-progress': { title: 'In Progress', cards: filteredTasks.filter(t => t.column === 'in-progress') },
    'done': { title: 'Done', cards: filteredTasks.filter(t => t.column === 'done') },
  }), [filteredTasks]);

  return (
    <div className="kanban-board">
      <div className="container">
        <header className="kanban-header">
          <h1 className="kanban-title">Kanban Board</h1>
          <div className="kanban-header-actions">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="theme-toggle-button"
            >
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <button
              onClick={handleOpenModal}
              className="add-task-button"
            >
              Add Task
            </button>
          </div>
        </header>

        <div className="kanban-controls">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <div className="kanban-filter">
            <span className="filter-label">Filter by Priority:</span>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="filter-select"
            >
              <option value="All">All</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div className="kanban-columns">
          {Object.entries(columns).map(([columnId, columnData]) => (
            <Column
              key={columnId}
              columnId={columnId}
              title={columnData.title}
              cards={columnData.cards}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onDragStart={handleDragStart}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>

        <AddEditTaskModal
          isVisible={isModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleAddEditTask}
          taskToEdit={taskToEdit}
        />
      </div>
    </div>
  );
}
