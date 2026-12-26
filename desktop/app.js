
const clock = document.getElementById("clock");
const date = document.getElementById("date");

let previous = "";

function updateClock() {
  const now = new Date();

  const time = [
    now.getHours(),
    now.getMinutes(),
    now.getSeconds()
  ].map(n => String(n).padStart(2, "0"));

  const formatted = time.join(":");

  if (formatted !== previous) {
    const spans = clock.querySelectorAll("span");

    time.forEach((value, index) => {
      if (spans[index].textContent !== value) {
        spans[index].classList.remove("flip");
        void spans[index].offsetWidth;
        spans[index].textContent = value;
        spans[index].classList.add("flip");
      }
    });

    previous = formatted;
  }

  const weekdays = [
    "SUN", "MON", "TUE", "WED",
    "THU", "FRI", "SAT"
  ];

  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");

  date.textContent =
    `${y} / ${m} / ${d}  ${weekdays[now.getDay()]}`;
}

updateClock();
setInterval(updateClock, 100);
