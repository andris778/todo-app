import { useState, useEffect } from 'react';
import ToDo from './ToDo';
import DiariesList from './DiariesList';

function App() {
  // Sākuma vērtība no localStorage vai noklusējuma masīvs
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, task: "Iemācīties React", completed: false },
          { id: 2, task: "Iemācīties Laravel", completed: true },
          { id: 3, task: "Nopirkt pienu", completed: false },
        ];
  });

  const [newTask, setNewTask] = useState("");

  // Saglabā todos localStorage katru reizi, kad tie mainās
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function handleAdd(event) {
    event.preventDefault();
    if (!newTask.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      task: newTask,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setNewTask("");
  }

  function handleDelete(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function handleToggle(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function handleEdit(id, newText) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, task: newText } : todo
      )
    );
  }

  return (
    <>
      <h1>Veicamie uzdevumi</h1>

      <form onSubmit={handleAdd}>
        <label>
          <input
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Jauns uzdevums..."
          />
        </label>
        <button type="submit">Pievienot</button>
      </form>

      {todos.map((todo) => {
        return (
          <ToDo
            key={todo.id}
            {...todo}
            onDelete={handleDelete}
            onToggle={handleToggle}
            onEdit={handleEdit}
          />
        );
      })}

      <DiariesList />
    </>
  );
}

export default App;