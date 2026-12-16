import { useState } from 'react';

function ToDo({ id, task, completed, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task);

  function handleSave() {
    onEdit(id, editedText);
    setIsEditing(false);
  }

  return (
    <article>
      {isEditing ? (
        <>
          <input
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
          />
          <button onClick={handleSave}>Saglabāt</button>
          <button onClick={() => setIsEditing(false)}>Atcelt</button>
        </>
      ) : (
        <>
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={() => onToggle(id)}
            />
            {task}
          </label>
          <button onClick={() => setIsEditing(true)}>Rediģēt</button>
          <button onClick={() => onDelete(id)}>-❌-</button>
        </>
      )}
    </article>
  );
}

export default ToDo;