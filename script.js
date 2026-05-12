let time = 25 * 60;
let timer;
let running = false;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  seconds = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("timer").innerText =
    `${minutes}:${seconds}`;
}

function startTimer() {
  if (!running) {
    running = true;

    timer = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      } else {
        clearInterval(timer);
        alert("⏰ Time's up! Take a short break.");
        running = false;
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  running = false;
  time = 25 * 60;
  updateDisplay();
}

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  let li = document.createElement("li");
  li.innerText = taskText;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}

updateDisplay();