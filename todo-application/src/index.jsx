import { useState, useEffect, useRef } from "react";
import "./index.css";

const quotes = [
  "Do one thing at a time.",
  "Progress, not perfection.",
  "Small steps. Big wins.",
  "Done is better than perfect.",
];

const filters = ["All", "Active", "Done"];

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Design something beautiful", done: true },
    { id: 2, text: "Ship it to the world", done: false },
    { id: 3, text: "Celebrate small wins", done: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");
  const [quoteIdx] = useState(() => Math.floor(Math.random() * quotes.length));
  const [animate, setAnimate] = useState(null);
  const inputRef = useRef(null);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const id = Date.now();
    setTodos((prev) => [{ id, text: trimmed, done: false }, ...prev]);
    setInput("");
    setAnimate(id);
    setTimeout(() => setAnimate(null), 600);
    inputRef.current?.focus();
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    setTodos((prev) => prev.filter((t) => !t.done));
  };

  const filtered = todos.filter((t) => {
    if (filter === "Active") return !t.done;
    if (filter === "Done") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;
  const progress = todos.length === 0 ? 0 : Math.round((doneCount / todos.length) * 100);

  return (
    <>
      <div className="app">
        <div className="header">
          <div className="date-label">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </div>
          <h1 className="title">My <span>Tasks</span></h1>
          <p className="quote">"{quotes[quoteIdx]}"</p>
        </div>

        <div className="progress-row">
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-label">{progress}%</span>
        </div>

        <div className="input-row">
          <input
            ref={inputRef}
            className="todo-input"
            placeholder="Add a new task…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <button className="add-btn" onClick={addTodo}>+</button>
        </div>

        <div className="filter-row">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {filtered.length === 0 && (
            <li className="empty-state">
              {filter === "Done" ? "Nothing completed yet." : "All clear — add a task above!"}
            </li>
          )}
          {filtered.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item${animate === todo.id ? " new-item" : ""}`}
            >
              <button
                className={`check-btn${todo.done ? " checked" : ""}`}
                onClick={() => toggleTodo(todo.id)}
                aria-label="Toggle"
              >
                {todo.done && (
                  <svg className="checkmark" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="#0d0d0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
              <span className={`todo-text${todo.done ? " done" : ""}`}>{todo.text}</span>
              <button className="del-btn" onClick={() => deleteTodo(todo.id)} aria-label="Delete">✕</button>
            </li>
          ))}
        </ul>

        <div className="footer">
          <span className="count-label">
            {todos.filter((t) => !t.done).length} remaining · {todos.length} total
          </span>
          {doneCount > 0 && (
            <button className="clear-btn" onClick={clearDone}>Clear completed</button>
          )}
        </div>
      </div>
    </>
  );
}