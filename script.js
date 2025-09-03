let count = 0;
const counter = document.getElementById("counter");
const button = document.getElementById("peanutButton");
const autoBtn = document.getElementById("autoBtn");

function updateCounter() {
  counter.textContent = count;
}

button.addEventListener("click", () => {
  count++;
  updateCounter();
});

autoBtn.addEventListener("click", () => {
  if (count >= 100) {
    count -= 100; // pay the cost
    updateCounter();

    setInterval(() => {
      count += 10; // earn 10 peanuts every second
      updateCounter();
    }, 1000);

    autoBtn.disabled = true; // can only buy once
    autoBtn.textContent = "Auto Peanuts Active!";
  } else {
    alert("Not enough peanuts! You need 100.");
  }
});
