const titleInput = document.getElementById("note-title");
const contentInput = document.getElementById("note-content");
const categorySelect = document.getElementById("note-category");
const addNoteBtn = document.getElementById("add-note");
const notesList = document.getElementById("notes-list");
const searchInput = document.getElementById("search-input");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

function renderNotes(filter = "") {
    notesList.innerHTML = "";
    const filteredNotes = notes.filter(note => 
        note.title.includes(filter) || 
        note.content.includes(filter) || 
        note.category.includes(filter)
    );

    filteredNotes.forEach((note, index) => {
        const card = document.createElement("div");
        card.classList.add("note-card");
        card.innerHTML = `
            <h3>${note.title}</h3>
            <small>${note.category}</small>
            <p>${note.content}</p>
            <div class="actions">
                <button class="edit-btn">ویرایش</button>
                <button>حذف</button>
            </div>
        `;
        card.querySelector(".edit-btn").addEventListener("click", () => editNote(index));
        card.querySelector("button:last-child").addEventListener("click", () => deleteNote(index));
        notesList.appendChild(card);
    });
}

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const category = categorySelect.value;

    if (!title || !content) {
        alert("لطفاً عنوان و متن یادداشت را پر کنید");
        return;
    }

    const newNote = { title, content, category };

    if (editIndex !== null) {
        notes[editIndex] = newNote;
        editIndex = null;
        addNoteBtn.textContent = "➕ افزودن یادداشت";
    } else {
        notes.push(newNote);
    }

    saveNotes();
    renderNotes();
    clearInputs();
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
}

function editNote(index) {
    const note = notes[index];
    titleInput.value = note.title;
    contentInput.value = note.content;
    categorySelect.value = note.category;
    editIndex = index;
    addNoteBtn.textContent = "✏️ ذخیره تغییرات";
}

function clearInputs() {
    titleInput.value = "";
    contentInput.value = "";
    categorySelect.value = "عمومی";
}

addNoteBtn.addEventListener("click", addNote);
searchInput.addEventListener("input", (e) => renderNotes(e.target.value));

renderNotes();
