// frontend/script.js

const API_URL = "http://localhost:3000/notes"; // Change to deployed backend later

// Fetch and display notes
async function fetchNotes() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) {
      console.error("Error fetching notes:", await res.text());
      return;
    }

    const notes = await res.json();
    const notesList = document.getElementById("notesList");
    notesList.innerHTML = "";

    notes.forEach(note => {
      const li = document.createElement("li");
      li.textContent = note.content;

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.style.marginLeft = "10px";
      delBtn.onclick = () => deleteNote(note.id);

      li.appendChild(delBtn);
      notesList.appendChild(li);
    });
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

// Add a new note
async function addNote() {
  const input = document.getElementById("noteInput");
  const content = input.value.trim();
  if (!content) return;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });

    if (!res.ok) {
      console.error("Backend error:", await res.text());
      return;
    }

    input.value = "";
    fetchNotes();
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

// Delete note
async function deleteNote(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) {
      console.error("Error deleting note:", await res.text());
      return;
    }
    fetchNotes();
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

document.getElementById("addNoteBtn").addEventListener("click", addNote);
fetchNotes();