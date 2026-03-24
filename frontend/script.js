const API_URL = "http://localhost:3000/notes";

async function fetchNotes() {
  const res = await fetch(API_URL);
  const notes = await res.json();

  const container = document.getElementById("notesContainer");
  container.innerHTML = "";

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";

    div.innerHTML = `
      <p>${note.content}</p>
      <button onclick="deleteNote(${note.id})">Delete</button>
    `;

    container.appendChild(div);
  });
}

async function addNote() {
  const input = document.getElementById("noteInput");
  const content = input.value;

  if (!content) return;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ content })
  });

  input.value = "";
  fetchNotes();
}

async function deleteNote(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  fetchNotes();
}

fetchNotes();