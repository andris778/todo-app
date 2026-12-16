import { useState } from 'react';
import Diary from './Diary';

function DiariesList() {
  const [diaries, setDiaries] = useState([
    {
      id: 1,
      title: "Pirmā diena",
      body: "Šodien sāku mācīties React.",
      date: "2024-01-01",
    },
    {
      id: 2,
      title: "Otrā diena",
      body: "Izveidoju savu pirmo komponenti.",
      date: "2024-01-02",
    },
    {
      id: 3,
      title: "Trešā diena",
      body: "Sapratu, kā darbojas props.",
      date: "2024-01-03",
    },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newDate, setNewDate] = useState("");

  function handleAdd(event) {
    event.preventDefault();

    const newDiary = {
      id: crypto.randomUUID(),
      title: newTitle,
      body: newBody,
      date: newDate,
    };

    setDiaries([...diaries, newDiary]);
    setNewTitle("");
    setNewBody("");
    setNewDate("");
  }

  function handleDelete(id) {
    setDiaries((prevDiaries) =>
      prevDiaries.filter((diary) => diary.id !== id)
    );
  }

  function handleEdit(id, updatedDiary) {
    setDiaries((prevDiaries) =>
      prevDiaries.map((diary) =>
        diary.id === id ? { ...diary, ...updatedDiary } : diary
      )
    );
  }

  return (
    <div>
      <h2>Dienasgrāmatas ieraksti</h2>

      <form onSubmit={handleAdd}>
        <label>
          <input
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            placeholder="Nosaukums"
          />
          <input
            value={newBody}
            onChange={(event) => setNewBody(event.target.value)}
            placeholder="Teksts"
          />
          <input
            value={newDate}
            onChange={(event) => setNewDate(event.target.value)}
            placeholder="Datums"
          />
        </label>
        <button type="submit">Pievienot</button>
      </form>

      {diaries.map((diary) => {
        return (
          <Diary
            key={diary.id}
            {...diary}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        );
      })}
    </div>
  );
}

export default DiariesList;