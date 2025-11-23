import React, { useReducer, useRef, useLayoutEffect, useId } from "react";

// reducer for notes: demonstrates useReducer
function notesReducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.payload;
    case "ADD":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((n) => n.id !== action.payload);
    default:
      return state;
  }
}

const STORAGE_KEY = "weather_notes_v1";

export default function Notes() {
  const idBase = useId();
  const [notes, dispatch] = useReducer(
    notesReducer,
    [],
    () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    }
  );

  const textareaRef = useRef();
  const containerRef = useRef();

  // persist notes
  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {}
  }, [notes]);

  // scroll to bottom when notes change (useLayoutEffect to avoid flicker)
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [notes]);

  const handleAdd = () => {
    const text = textareaRef.current.value.trim();
    if (!text) return;
    const newNote = { id: Date.now().toString(), text, date: new Date().toISOString() };
    dispatch({ type: "ADD", payload: newNote });
    textareaRef.current.value = "";
    textareaRef.current.focus();
  };

  const handleRemove = (id) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  return (
    <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-800/70 shadow-sm">
      <h3 className="text-lg font-semibold mb-2">My Weather Notes</h3>
      <textarea
        id={`${idBase}-note`}
        ref={textareaRef}
        rows={3}
        placeholder="Add a note about today's weather..."
        className="w-full p-2 border rounded-md mb-2"
      />
      <div className="flex gap-2 mb-4">
        <button onClick={handleAdd} className="px-3 py-2 bg-sky-600 text-white rounded-md">Save Note</button>
        <button onClick={() => { textareaRef.current.value = ""; textareaRef.current.focus(); }} className="px-3 py-2 border rounded-md">Clear</button>
      </div>

      <div ref={containerRef} className="max-h-40 overflow-auto space-y-2">
        {notes.length === 0 && <div className="text-sm opacity-70">No notes yet — add one!</div>}
        {notes.map((n) => (
          <div key={n.id} className="p-2 rounded-md bg-white/60 dark:bg-slate-700/60 flex justify-between items-start">
            <div>
              <div className="text-sm">{n.text}</div>
              <div className="text-xs opacity-70">{new Date(n.date).toLocaleString()}</div>
            </div>
            <button onClick={() => handleRemove(n.id)} className="ml-4 text-sm text-red-600">Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
