
const prayerNames = [
  "Fajr",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
  "Jumu'ah"
];

const prayerTimes = {
  Fajr: "05:38",
  Dhuhr: "12:29",
  Asr: "16:28",
  Maghrib: "18:04",
  Isha: "19:21",
  "Jumu'ah": "12:29"
};

function updateDate() {
  const date = new Date();
  document.getElementById("date").textContent =
    date.toDateString();
}

function renderPrayers() {
  const container = document.getElementById("prayers");

  container.innerHTML = prayerNames.map(name => `
    <div class="prayer">
      <b>${name}</b>
      <span>${prayerTimes[name]}</span>
    </div>
  `).join("");
}

function renderSettings() {
  const container = document.getElementById("settings");

  container.innerHTML = prayerNames.map(name => `
    <label>${name} Time</label>
    <input
      type="time"
      id="time-${name}"
      value="${prayerTimes[name]}"
      onchange="changeTime('${name}', this.value)"
    >
  `).join("");
}

function changeTime(name, value) {
  prayerTimes[name] = value;
  renderPrayers();
}

function renderAudio() {
  const container = document.getElementById("audio");

  container.innerHTML = prayerNames.map(name => `
    <div class="prayer">
      <b>${name} Audio</b>
    </div>
    <input
      type="file"
      accept="audio/*"
      id="file-${name}"
    >
    <button class="action"
      onclick="previewAudio('${name}')">
      Preview Audio
    </button>
  `).join("");
}

let audioPlayer = null;

function previewAudio(name) {
  const file = document.getElementById("file-" + name).files[0];

  if (!file) {
    alert("Please select an audio file first.");
    return;
  }

  if (audioPlayer) {
    audioPlayer.pause();
  }

  audioPlayer = new Audio(URL.createObjectURL(file));
  audioPlayer.play();
}

function showFeature(name) {
  document.getElementById("feature").innerHTML =
    "<h2>" + name + "</h2>" +
    "<p>Welcome to Namaz Pro " + name + " section.</p>";
}

updateDate();
renderPrayers();
renderSettings();
renderAudio();
