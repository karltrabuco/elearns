const taken = localStorage.getItem("taken") || 0;
const correct = localStorage.getItem("correct") || 0;

document.getElementById("taken").textContent = taken;
document.getElementById("correct").textContent = correct;
