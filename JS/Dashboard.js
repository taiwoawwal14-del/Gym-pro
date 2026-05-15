// ── Registered Members ──
// Starts at 0 and goes up by 1 every time someone signs up

// Get the saved member count from localStorage
let totalMembers = parseInt(localStorage.getItem("totalMembers")) || 0;

// If someone just signed up, add 1
const justSignedUp = localStorage.getItem("justSignedUp");
if (justSignedUp === "true") {
  totalMembers = totalMembers + 1;
  localStorage.setItem("totalMembers", totalMembers);
  localStorage.setItem("justSignedUp", "false");
}

// Animate the number counting up from 0
const memberEl = document.getElementById("memberCount");
let count = 0;
const interval = setInterval(function () {
  count = count + 1;
  memberEl.textContent = count;
  if (count >= totalMembers) {
    clearInterval(interval);
  }
}, 30);

// If no members yet just show 0
if (totalMembers === 0) {
  memberEl.textContent = "0";
}


// ── Day Streak ──
// Starts at 0 — goes up when the user completes a workout
const streak = parseInt(localStorage.getItem("streak")) || 0;
document.getElementById("streakCount").textContent = streak;


// ── Workouts Completed ──
// Starts at 0 — goes up each time a workout is finished
const workouts = parseInt(localStorage.getItem("workoutsCompleted")) || 0;
document.getElementById("workoutCount").textContent = workouts;