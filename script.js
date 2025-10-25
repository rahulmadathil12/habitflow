// ---------- ACCOUNT MANAGEMENT ----------
function signup() {
  const user = document.getElementById("signupUser").value;
  const pass = document.getElementById("signupPass").value;
  if (!user || !pass) return alert("Please fill all fields");

  localStorage.setItem("user_" + user, pass);
  alert("Account created successfully!");
  window.location.href = "login.html";
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;
  const stored = localStorage.getItem("user_" + user);

  if (stored === pass) {
    localStorage.setItem("loggedInUser", user);
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// ---------- HABIT TRACKER ----------
const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitList = document.getElementById("habitList");

let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function renderHabits() {
  if (!habitList) return;
  habitList.innerHTML = "";
  habits.forEach((habit, i) => {
    const li = document.createElement("li");
    li.className = "habit";
    li.innerHTML = `
      <span class="${habit.done ? 'done' : ''}">${habit.name}</span>
      <div>
        <button onclick="toggleHabit(${i})">${habit.done ? 'Undo' : 'Done'}</button>
        <button onclick="deleteHabit(${i})">❌</button>
      </div>
    `;
    habitList.appendChild(li);
  });
  renderCalendar();
}

function addHabit() {
  const name = habitInput.value.trim();
  if (!name) return;
  habits.push({ name, done: false, startDate: new Date().toDateString(), streak: 0 });
  habitInput.value = "";
  saveHabits();
  renderHabits();
}

function toggleHabit(i) {
  habits[i].done = !habits[i].done;
  if (habits[i].done) habits[i].streak++;
  saveHabits();
  renderHabits();
}

function deleteHabit(i) {
  habits.splice(i, 1);
  saveHabits();
  renderHabits();
}

if (addHabitBtn) addHabitBtn.addEventListener("click", addHabit);
if (window.location.pathname.includes("dashboard")) renderHabits();

// ---------- CALENDAR ----------
function renderCalendar() {
  const calendar = document.getElementById("calendar");
  if (!calendar) return;
  calendar.innerHTML = "";
  const daysInMonth = 30;
  for (let i = 1; i <= daysInMonth; i++) {
    const div = document.createElement("div");
    div.className = "day";
    div.textContent = i;
    div.onclick = () => div.classList.toggle("done");
    calendar.appendChild(div);
  }
}

// ---------- CHART / STREAK PAGE ----------
if (window.location.pathname.includes("chart")) {
  const chartSection = document.getElementById("chartSection");
  const habitsData = JSON.parse(localStorage.getItem("habits")) || [];
  chartSection.innerHTML = habitsData
    .map(h => `
      <div class="habit">
        <strong>${h.name}</strong><br>
        Start: ${h.startDate}<br>
        Streak: ${h.streak} days
      </div>
    `)
    .join("");
}
