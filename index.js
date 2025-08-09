// Check if we are on Page 1 before adding event listener
if (document.querySelector("#submit")) {
  const hourField = document.querySelector("#hours");
  const minutiesField = document.querySelector("#minuties");
  const secondField = document.querySelector("#seconds");
  const btnSubmit = document.querySelector("#submit");

  btnSubmit.addEventListener("click", (event) => {
    event.preventDefault(); // Prevent form from navigating

    var hourValue = hourField.value || "00";
    var minutieValue = minutiesField.value || "00";
    var secondValue = secondField.value || "00";

    // Store values in localStorage
    localStorage.setItem("hrs", hourValue);
    localStorage.setItem("mins", minutieValue);
    localStorage.setItem("secs", secondValue);

    // Redirect to second page
    window.location.href = "index2.html";
  });
}

// Check if we are on Page 2 before accessing elements
if (window.location.pathname.includes("index2.html")) {
  const hourBox = document.querySelector(".hour");
  const minuteBox = document.querySelector(".minuties");
  const secondBox = document.querySelector(".seconds");

  const btnStart = document.querySelector("#btnStart");
  const btnStop = document.querySelector("#btnStop");
  const btnResist = document.querySelector("#btnResist");

  let interval;
  let hours = parseInt(localStorage.getItem("hrs")) || 0;
  let minutes = parseInt(localStorage.getItem("mins")) || 0;
  let seconds = parseInt(localStorage.getItem("secs")) || 0;

  // Create an audio element for the alarm
  const alarmSound = new Audio("alarm.mp3"); // Make sure to add 'alarm.mp3' in your project folder

  // Display values in the divs
  function updateDisplay() {
    hourBox.textContent = String(hours).padStart(2, "0");
    minuteBox.textContent = String(minutes).padStart(2, "0");
    secondBox.textContent = String(seconds).padStart(2, "0");
  }

  updateDisplay();

  // Start Button Functionality
  btnStart.addEventListener("click", () => {
    clearInterval(interval); // Prevent multiple intervals
    interval = setInterval(() => {
      if (seconds > 0 || minutes > 0 || hours > 0) {
        if (seconds === 0) {
          if (minutes > 0) {
            minutes--;
            seconds = 59;
          } else if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
          }
        } else {
          seconds--;
        }
        updateDisplay();
      } else {
        clearInterval(interval);
        playAlarm(); // Play alarm when time reaches 00:00:00
      }
    }, 1000);
  });

  // Stop Button Functionality
  btnStop.addEventListener("click", () => {
    clearInterval(interval);
    stopAlarm();
  });

  // Reset Button Functionality
  btnResist.addEventListener("click", () => {
    clearInterval(interval);
    stopAlarm();
    hours = parseInt(localStorage.getItem("hrs")) || 0;
    minutes = parseInt(localStorage.getItem("mins")) || 0;
    seconds = parseInt(localStorage.getItem("secs")) || 0;
    updateDisplay();
  });

  // Function to play the alarm sound
  function playAlarm() {
    alarmSound.loop = true; // Make the alarm repeat
    alarmSound.play();
    setTimeout(() => {
      stopAlarm(); // Stop the alarm after 10 seconds automatically
    }, 10000);
  }

  // Function to stop the alarm sound
  function stopAlarm() {
    alarmSound.pause();
    alarmSound.currentTime = 0; // Reset the audio position
  }
}
