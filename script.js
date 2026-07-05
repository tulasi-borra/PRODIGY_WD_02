// ===========================
// DOM Element References
// ===========================
const displayEl = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const clearLapsBtn = document.getElementById('clearLapsBtn');
const lapsList = document.getElementById('lapsList');

// ===========================
// State Variables
// ===========================
let timerInterval = null;   // Holds the setInterval reference
let elapsedTime = 0;        // Total elapsed time in milliseconds
let startTimestamp = 0;     // Timestamp when the stopwatch was last started/resumed
let laps = [];              // Array of lap times (in milliseconds)

// ===========================
// Format Time Helper
// Converts milliseconds into "HH : MM : SS : MS" format
// ===========================
function formatTime(timeInMs) {
  const hours = Math.floor(timeInMs / 3600000);
  const minutes = Math.floor((timeInMs % 3600000) / 60000);
  const seconds = Math.floor((timeInMs % 60000) / 1000);
  const milliseconds = Math.floor((timeInMs % 1000) / 10); // 2-digit ms

  // Pad each unit with leading zero if needed
  const pad = (num) => String(num).padStart(2, '0');

  return `${pad(hours)} : ${pad(minutes)} : ${pad(seconds)} : ${pad(milliseconds)}`;
}

// ===========================
// Update Display
// Called on every interval tick to refresh the shown time
// ===========================
function updateDisplay() {
  const currentTime = Date.now() - startTimestamp + elapsedTime;
  displayEl.textContent = formatTime(currentTime);
}

// ===========================
// Start Stopwatch
// Begins timing from zero (or from current elapsedTime if resuming)
// ===========================
function startStopwatch() {
  startTimestamp = Date.now();

  // Update display every 10ms for smooth millisecond changes
  timerInterval = setInterval(updateDisplay, 10);

  // Update button states
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  resumeBtn.disabled = true;
  lapBtn.disabled = false;
}

// ===========================
// Pause Stopwatch
// Stops the timer but keeps the elapsed time saved
// ===========================
function pauseStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;

  // Save the time accumulated so far
  elapsedTime += Date.now() - startTimestamp;

  // Update button states
  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
  lapBtn.disabled = true;
}

// ===========================
// Resume Stopwatch
// Continues timing from where it was paused
// ===========================
function resumeStopwatch() {
  startTimestamp = Date.now();
  timerInterval = setInterval(updateDisplay, 10);

  // Update button states
  pauseBtn.disabled = false;
  resumeBtn.disabled = true;
  lapBtn.disabled = false;
}

// ===========================
// Reset Stopwatch
// Stops timing and resets everything to zero
// ===========================
function resetStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  startTimestamp = 0;

  displayEl.textContent = formatTime(0);

  // Reset button states
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resumeBtn.disabled = true;
  lapBtn.disabled = true;

  // Clear laps as well since the session has ended
  clearLaps();
}

// ===========================
// Add Lap
// Records the current elapsed time as a new lap
// ===========================
function addLap() {
  const currentTime = Date.now() - startTimestamp + elapsedTime;
  laps.push(currentTime);
  renderLaps();
}

// ===========================
// Render Laps List
// Rebuilds the lap list in the DOM, newest lap on top
// ===========================
function renderLaps() {
  lapsList.innerHTML = '';

  if (laps.length === 0) {
    const emptyMsg = document.createElement('li');
    emptyMsg.className = 'laps-empty';
    emptyMsg.textContent = 'No laps recorded yet.';
    lapsList.appendChild(emptyMsg);
    return;
  }

  // Loop from last lap to first so the newest lap appears at the top
  for (let i = laps.length - 1; i >= 0; i--) {
    const lapItem = document.createElement('li');
    const lapNumber = i + 1;
    const lapTimeFormatted = formatTime(laps[i]);

    const lapLabel = document.createElement('span');
    lapLabel.textContent = `Lap ${lapNumber}`;

    const lapTime = document.createElement('span');
    lapTime.textContent = lapTimeFormatted;

    lapItem.appendChild(lapLabel);
    lapItem.appendChild(lapTime);
    lapsList.appendChild(lapItem);
  }
}

// ===========================
// Clear Laps
// Empties the laps array and updates the UI
// ===========================
function clearLaps() {
  laps = [];
  renderLaps();
}

// ===========================
// Event Listeners
// ===========================
startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resumeBtn.addEventListener('click', resumeStopwatch);
resetBtn.addEventListener('click', resetStopwatch);
lapBtn.addEventListener('click', addLap);
clearLapsBtn.addEventListener('click', clearLaps);

// ===========================
// Initial Render
// Show the empty state for laps and 00:00:00:00 display on page load
// ===========================
renderLaps();
displayEl.textContent = formatTime(0);