import React, { useState, useEffect } from "react";
import api from "./api";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function fetchNotes() {
    const res = await api.get("/notes");
    setNotes(res.data);
  }

  async function createNote() {
    await api.post("/notes", { title, body });
    setTitle("");
    setBody("");
    fetchNotes();
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>FastAPI Notes</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Body"
        value={body}
        onChange={e => setBody(e.target.value)}
      />
      <br /><br />

      <button onClick={createNote}>Create</button>

      <hr />
      <ul>
        {notes.map(n => (
          <li key={n.id}>
            <b>{n.title}</b> — {n.body}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
