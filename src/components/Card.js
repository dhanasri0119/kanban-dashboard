import React, { useState, useCallback, useMemo } from 'react';

const Card = React.memo(({ card, onEdit, onDelete, onDragStart }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const priorityClasses = useMemo(() => {
    const baseClass = "card-priority-tag";
    switch (card?.priority) {
      case 'Low':
        return `${baseClass} card-priority-low`;
      case 'Medium':
        return `${baseClass} card-priority-medium`;
      case 'High':
        return `${baseClass} card-priority-high`;
      default:
        return baseClass;
    }
  }, [card?.priority]);

  const handleToggleExpand = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);

  if (!card) {
    return null;
  }

  return (
    <div
      className="card-container"
      draggable
      onDragStart={(e) => onDragStart(e, card.id)}
      onClick={handleToggleExpand}
    >
      <div className="card-header">
        <h3 className="card-title">{card.title}</h3>
        <span className={priorityClasses}>
          {card.priority}
        </span>
      </div>
      {isExpanded && (
        <>
          <p className="card-description">{card.description}</p>
          <div className="card-footer">
            <span className="card-date">Created: {new Date(card.creationDate).toLocaleDateString()}</span>
            <div className="card-actions">
              <button
                className="card-edit-button"
                onClick={(e) => { e.stopPropagation(); onEdit(card); }}
              >
                Edit
              </button>
              <button
                className="card-delete-button"
                onClick={(e) => { e.stopPropagation(); onDelete(card.id); }}
              >
                Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
});

export default Card;
