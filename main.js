document.addEventListener("DOMContentLoaded", () => {
  const tutorials = [
    { title: "Basic Math", desc: "Learn addition, subtraction, multiplication." },
    { title: "Networking Basics", desc: "IP, subnetting, routing." },
    { title: "Logic Skills", desc: "Pattern solving and puzzles." }
  ];

  const list = document.getElementById("tutorial-list");

  tutorials.forEach(t => {
    const item = document.createElement("div");
    item.innerHTML = `<h3>${t.title}</h3><p>${t.desc}</p>`;
    list.appendChild(item);
  });
});
