import React, { useState } from "react";

export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [notes, setNotes] = useState(task.notes || "");

  const save = () => {
    if (title.trim() === "") return;
    onEdit(task.id, title.trim(), notes.trim());
    setEditing(false);
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
      />

      {editing ? (
        <div className="edit-container">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
          />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes..."
          ></textarea>

          <button onClick={save}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div className="task-info">
          <span className={task.completed ? "completed" : ""}>
            {task.title}
          </span>
          {task.notes && <p className="notes">{task.notes}</p>}

          <div className="item-actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </div>

          {task.createdAt && (
            <small className="date">
              Created: {task.createdAt.toDate().toLocaleString()}
            </small>
          )}
        </div>
      )}
    </li>
  );
}
