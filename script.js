const prayerNames = [
    "Fajr",
    "Dhuhr",
    "Asr",
    "Maghrib",
    "Isha",
    "Jumu'ah"
];

const prayerTimes = {
    "Fajr": "05:38",
    "Dhuhr": "12:29",
    "Asr": "16:28",
    "Maghrib": "18:04",
    "Isha": "19:21",
    "Jumu'ah": "12:29"
};

const audioFiles = {};
let audioPlayer = null;

function updateDate() {
    const dateElement = document.getElementById("date");

    if (dateElement) {
        dateElement.textContent =
            new Date().toDateString();
    }
}

function renderPrayers() {
    const area = document.getElementById("prayers");

    if (!area) return;

    area.innerHTML = prayerNames.map(name => `
        <div class="prayer-row">
            <strong>${name}</strong>
            <span>${prayerTimes[name]}</span>
        </div>
    `).join("");
}

function renderSettings() {
    const area = document.getElementById("settings");

    if (!area) return;

    area.innerHTML = prayerNames.map((name, index) => `
        <div class="setting-row">
            <strong>${name}</strong>
            <input
                type="time"
                id="time-${index}"
                value="${prayerTimes[name]}"
                onchange="changeTime(${index}, this.value)"
            >
        </div>
    `).join("");
}

function changeTime(index, value) {
    const name = prayerNames[index];

    if (!name || !value) return;

    prayerTimes[name] = value;
    renderPrayers();
}

function renderAudio() {
    const area = document.getElementById("audio");

    if (!area) return;

    area.innerHTML = prayerNames.map((name, index) => `
        <div class="audio-row">
            <strong>${name} Adhan</strong>
            <input
                type="file"
                id="file-${index}"
                accept="audio/mpeg,audio/mp3,audio/*"
            >
            <button onclick="previewAudio(${index})">
                Preview
            </button>
        </div>
    `).join("");
}

function previewAudio(index) {
    const input = document.getElementById("file-" + index);

    if (!input || !input.files || !input.files[0]) {
        alert("Please select an MP3 file first.");
        return;
    }

    if (audioPlayer) {
        audioPlayer.pause();
    }

    audioPlayer = new Audio(
        URL.createObjectURL(input.files[0])
    );

    audioPlayer.play();
}

function show(name) {
    const area = document.getElementById("feature");

    if (!area) return;

    area.innerHTML = `
        <h2>${name}</h2>
        <p>${name} section of Namaz Pro.</p>
        <p>More Islamic features will be added here.</p>
    `;
}

function startApp() {
    updateDate();
    renderPrayers();
    renderSettings();
    renderAudio();
}

document.addEventListener("DOMContentLoaded", startApp);
