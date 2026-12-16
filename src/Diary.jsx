import { useState } from 'react';

function Diary({ id, title, body, date, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedBody, setEditedBody] = useState(body);
  const [editedDate, setEditedDate] = useState(date);

  function handleSave() {
    onEdit(id, {
      title: editedTitle,
      body: editedBody,
      date: editedDate,
    });
    setIsEditing(false);
  }

  return (
    <article>
      {isEditing ? (
        <>
          <input
            value={editedTitle}
            onChange={(event) => setEditedTitle(event.target.value)}
            placeholder="Nosaukums"
          />
          <input
            value={editedBody}
            onChange={(event) => setEditedBody(event.target.value)}
            placeholder="Teksts"
          />
          <input
            value={editedDate}
            onChange={(event) => setEditedDate(event.target.value)}
            placeholder="Datums"
          />
          <button onClick={handleSave}>Saglabāt</button>
          <button onClick={() => setIsEditing(false)}>Atcelt</button>
        </>
      ) : (
        <>
          <h3>{title}</h3>
          <p>{body}</p>
          <small>{date}</small>
          <button onClick={() => setIsEditing(true)}>Rediģēt</button>
          <button onClick={() => onDelete(id)}>-❌-</button>
        </>
      )}
    </article>
  );
}

export default Diary;