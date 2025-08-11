import { useEffect, useState } from "react";

const API = "http://localhost:8080/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  async function load() {
    const res = await fetch(API);
    setTasks(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, done: false })
    });
    setTitle("");
    load();
  }

  async function toggle(id, current) {
    const t = tasks.find(x => x.id === id);
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...t, done: !current })
    });
    load();
  }

  async function remove(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <main style={{ maxWidth: 560, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>Task Tracker</h1>
      <form onSubmit={addTask} style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="New task…"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button>Add</button>
      </form>
      <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
        {tasks.map(t => (
          <li key={t.id}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid #eee" }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id, t.done)} />
            <span style={{ flex: 1, textDecoration: t.done ? "line-through" : "none" }}>{t.title}</span>
            <button onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
