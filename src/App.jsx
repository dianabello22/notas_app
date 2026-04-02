import { useState } from "react";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpenId(null);
    setUserMenuOpen(false);
  };

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "Diana" && password === "0610") {
      setUser("Diana Bello");
      setError("");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  const addNote = () => {
    if (!title.trim() && !text.trim()) return;

    const noteTitle = title.trim() || text.trim();
    setNotes([...notes, { id: Date.now(), title: noteTitle, text: text.trim() }]);
    setTitle("");
    setText("");
    setOpenModal(false);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
    setMenuOpenId(null);
  };

  const editNote = (note) => {
    setTitle(note.title);
    setText(note.text);
    setNotes(notes.filter((n) => n.id !== note.id));
    setOpenModal(true);
    setMenuOpenId(null);
  };

  if (!user) {
    return (
      <div className="app-bg login-view" onClick={closeMenus}>
        <div className="login-card" role="dialog" aria-label="Iniciar sesión">
          <h1>Notas</h1>

          <input
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button className="login-btn" onClick={handleLogin}>
            Iniciar sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-bg dashboard-view" onClick={closeMenus}>
      <div className="app-shell" onClick={(e) => e.stopPropagation()}>
        <header className="header">
          <h1>Notas</h1>

          <div className="user-block">
            <button className="add-btn" onClick={(e) => { e.stopPropagation(); setOpenModal(true); }} aria-label="Agregar nota">
              +
            </button>

            <div style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
              <div className="avatar" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                D
              </div>
              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="name">Diana Bello</div>
                  <button className="logout" onClick={() => setUser(null)}>
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="notes-list">
          {notes.length === 0 ? null : (
            notes.map((note) => (
              <article key={note.id} className="note-card">
                <div className="note-title" onClick={() => setSelectedNote(note)}>
                  {note.title}
                </div>

                <div className="note-actions">
                  <div className="menu" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="menu-btn"
                      onClick={(e) => { e.stopPropagation(); setMenuOpenId(menuOpenId === note.id ? null : note.id); }}
                      aria-label="Opciones"
                    >
                      ⋮
                    </button>

                    {menuOpenId === note.id && (
                      <div className="dropdown-menu">
                        <button onClick={() => editNote(note)}>Editar</button>
                        <button onClick={() => deleteNote(note.id)}>Eliminar</button>
                      </div>
                    )}
                  </div>

                  <button className="view-btn" onClick={() => setSelectedNote(note)}>
                    ›
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {(openModal || selectedNote) && (
        <div className="modal-overlay" onClick={() => { setOpenModal(false); setSelectedNote(null); setMenuOpenId(null); }}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {openModal ? (
              <>
                <h2>Nueva nota</h2>
                <input
                  placeholder="Título"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  placeholder="Texto"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="modal-actions">
                  <button className="ghost-btn" onClick={() => setOpenModal(false)}>
                    Cancelar
                  </button>
                  <button className="primary-btn" onClick={addNote}>
                    Guardar
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>{selectedNote?.title}</h2>
                <p>{selectedNote?.text || "(Sin contenido)"}</p>
                <button className="primary-btn" onClick={() => setSelectedNote(null)}>
                  Cerrar
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
