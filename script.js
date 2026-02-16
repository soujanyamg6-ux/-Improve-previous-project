let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];

const dateInput = document.getElementById("date");
const moodInput = document.getElementById("mood");
const activityInput = document.getElementById("activity");
const noteInput = document.getElementById("note");

function saveToStorage() {
  localStorage.setItem("journalEntries", JSON.stringify(entries));
}

function updateStats() {
  document.getElementById("totalCount").textContent = entries.length;

  const today = new Date().toISOString().split("T")[0];
  document.getElementById("todayCount").textContent =
    entries.filter(e => e.date === today).length;
}

function renderEntries(list = entries) {
  const container = document.getElementById("entryList");
  container.innerHTML = "";

  list.slice().reverse().forEach((entry, i) => {
    const realIndex = entries.length - 1 - i;

    const div = document.createElement("div");
    div.className = "entry";

    div.innerHTML = `
      <strong>${entry.date} • ${entry.mood}</strong>
      <p><em>${entry.activity}</em></p>
      <p>${entry.note}</p>
      <button onclick="editEntry(${realIndex})">Edit</button>
      <button onclick="deleteEntry(${realIndex})">Delete</button>
    `;

    container.appendChild(div);
  });

  updateStats();
}

document.getElementById("saveBtn").addEventListener("click", () => {
  if (!dateInput.value || !activityInput.value) {
    alert("Please fill required fields");
    return;
  }

  entries.push({
    date: dateInput.value,
    mood: moodInput.value,
    activity: activityInput.value,
    note: noteInput.value
  });

  saveToStorage();
  renderEntries();

  activityInput.value = "";
  noteInput.value = "";
});

function deleteEntry(index) {
  entries.splice(index, 1);
  saveToStorage();
  renderEntries();
}

function editEntry(index) {
  const e = entries[index];

  dateInput.value = e.date;
  moodInput.value = e.mood;
  activityInput.value = e.activity;
  noteInput.value = e.note;

  entries.splice(index, 1);
  saveToStorage();
  renderEntries();
}

document.getElementById("search").addEventListener("input", e => {
  const text = e.target.value.toLowerCase();
  const filtered = entries.filter(en =>
    en.activity.toLowerCase().includes(text)
  );
  renderEntries(filtered);
});

document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

renderEntries();
