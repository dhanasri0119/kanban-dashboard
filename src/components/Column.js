import React from 'react';
import Card from './Card.js';

const Column = React.memo(({ columnId, title, cards, onDragOver, onDrop, onDragStart, onEdit, onDelete }) => {
  return (
    <div
      className="column-container"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, columnId)}
    >
      <h2 className="column-title">{title} ({cards.length})</h2>
      <div className="column-card-list">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onDragStart={(e, id) => onDragStart(e, id, columnId)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
});

export default Column;
