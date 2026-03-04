import { useState, useEffect, useRef } from "react";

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
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0d0d0f;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          color: #f0ede8;
        }

        .app {
          width: 100%;
          max-width: 520px;
          padding: 0 1.25rem;
        }

        .header {
          margin-bottom: 2.5rem;
        }

        .date-label {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .title {
          font-family: 'Playfair Display', serif;
          font-size: 2.8rem;
          font-weight: 700;
          line-height: 1.1;
          color: #f0ede8;
          letter-spacing: -0.02em;
        }

        .title span {
          color: #c9a96e;
        }

        .quote {
          margin-top: 0.75rem;
          font-size: 0.8rem;
          color: #666;
          font-style: italic;
          letter-spacing: 0.02em;
        }

        .progress-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .progress-bar-bg {
          flex: 1;
          height: 4px;
          background: #1e1e22;
          border-radius: 99px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #c9a96e, #e8c98a);
          border-radius: 99px;
          transition: width 0.5s cubic-bezier(0.4,0,0.2,1);
        }

        .progress-label {
          font-size: 0.7rem;
          color: #c9a96e;
          font-weight: 500;
          letter-spacing: 0.05em;
          min-width: 2.5rem;
          text-align: right;
        }

        .input-row {
          display: flex;
          gap: 0.6rem;
          margin-bottom: 1.5rem;
        }

        .todo-input {
          flex: 1;
          background: #1a1a1e;
          border: 1px solid #2a2a30;
          border-radius: 10px;
          padding: 0.75rem 1rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          color: #f0ede8;
          outline: none;
          transition: border-color 0.2s;
        }

        .todo-input::placeholder { color: #444; }

        .todo-input:focus {
          border-color: #c9a96e;
          background: #1e1e24;
        }

        .add-btn {
          background: #c9a96e;
          color: #0d0d0f;
          border: none;
          border-radius: 10px;
          width: 44px;
          height: 44px;
          font-size: 1.4rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          transition: background 0.2s, transform 0.1s;
          flex-shrink: 0;
        }

        .add-btn:hover { background: #e8c98a; transform: scale(1.04); }
        .add-btn:active { transform: scale(0.96); }

        .filter-row {
          display: flex;
          gap: 0.4rem;
          margin-bottom: 1.25rem;
        }

        .filter-btn {
          background: none;
          border: 1px solid #2a2a30;
          border-radius: 99px;
          padding: 0.3rem 0.9rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          color: #888;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.03em;
        }

        .filter-btn.active {
          background: #c9a96e;
          border-color: #c9a96e;
          color: #0d0d0f;
          font-weight: 500;
        }

        .filter-btn:hover:not(.active) { border-color: #c9a96e; color: #c9a96e; }

        .todo-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-height: 80px;
        }

        .todo-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: #141416;
          border: 1px solid #222226;
          border-radius: 12px;
          padding: 0.85rem 1rem;
          transition: border-color 0.2s, transform 0.15s, opacity 0.3s;
          animation: slideIn 0.35s cubic-bezier(0.4,0,0.2,1);
        }

        .todo-item.new-item {
          animation: popIn 0.5s cubic-bezier(0.34,1.56,0.64,1);
        }

        .todo-item:hover {
          border-color: #2e2e34;
          transform: translateX(2px);
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(0.92) translateY(-8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }

        .check-btn {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #333;
          background: none;
          cursor: pointer;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          padding: 0;
        }

        .check-btn.checked {
          background: #c9a96e;
          border-color: #c9a96e;
        }

        .check-btn:hover:not(.checked) { border-color: #c9a96e; }

        .checkmark {
          display: none;
          width: 10px;
          height: 10px;
        }

        .check-btn.checked .checkmark { display: block; }

        .todo-text {
          flex: 1;
          font-size: 0.9rem;
          font-weight: 400;
          color: #d8d5cf;
          line-height: 1.4;
          transition: color 0.2s;
        }

        .todo-text.done {
          text-decoration: line-through;
          color: #444;
        }

        .del-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #333;
          font-size: 1rem;
          line-height: 1;
          padding: 0.15rem 0.3rem;
          border-radius: 6px;
          transition: color 0.2s, background 0.2s;
          opacity: 0;
        }

        .todo-item:hover .del-btn { opacity: 1; }
        .del-btn:hover { color: #e05a5a; background: #2a1a1a; }

        .footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1.25rem;
        }

        .count-label {
          font-size: 0.72rem;
          color: #444;
          letter-spacing: 0.04em;
        }

        .clear-btn {
          background: none;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          color: #555;
          cursor: pointer;
          letter-spacing: 0.04em;
          transition: color 0.2s;
          padding: 0.2rem 0.4rem;
        }

        .clear-btn:hover { color: #e05a5a; }

        .empty-state {
          text-align: center;
          padding: 2.5rem 0;
          color: #333;
          font-size: 0.85rem;
          letter-spacing: 0.03em;
          font-style: italic;
        }
      `}</style>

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