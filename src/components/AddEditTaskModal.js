import React, { useState, useEffect } from 'react';

const AddEditTaskModal = ({ isVisible, onClose, onSubmit, taskToEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [column, setColumn] = useState('to-do');
  const [priority, setPriority] = useState('Low');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setColumn(taskToEdit.column);
      setPriority(taskToEdit.priority);
    } else {
      setTitle('');
      setDescription('');
      setColumn('to-do');
      setPriority('Low');
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    const newTask = {
      id: taskToEdit?.id || `task-${Date.now()}`,
      title,
      description,
      column,
      priority,
      creationDate: taskToEdit?.creationDate || new Date().toISOString(),
    };
    onSubmit(newTask);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">
          {taskToEdit ? 'Edit Task' : 'Add New Task'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              rows="3"
            ></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="column" className="form-label">Column</label>
            <select
              id="column"
              value={column}
              onChange={(e) => setColumn(e.target.value)}
              className="form-select"
            >
              <option value="to-do">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="priority" className="form-label">Priority</label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="form-select"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="button-cancel"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button-submit"
            >
              {taskToEdit ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditTaskModal;
