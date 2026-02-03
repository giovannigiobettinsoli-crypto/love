const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let noClicks = 0;

const noTexts = [
  "ti prego 🥺",
  "daiiii 😭",
  "per favore 💔",
  "ok basta 😳"
];

noBtn.addEventListener("click", () => {
  noClicks++;

  // ingrandisce il bottone sì
  const scale = 1 + noClicks * 0.4;
  yesBtn.style.transform = `scale(${scale})`;

  if (noClicks < noTexts.length) {
    noBtn.textContent = noTexts[noClicks - 1];
  } else {
    // ultimo stadio: resta solo il sì
    noBtn.style.display = "none";
    yesBtn.style.transform = "scale(3)";
  }
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});