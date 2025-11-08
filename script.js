let coins = 0;
let profitPerTap = 14;
let energy = 6500;
const maxEnergy = 6500;

const coinCount = document.getElementById("coinCount");
const hamster = document.getElementById("hamster");
const energyDisplay = document.getElementById("energy");
const progressBar = document.getElementById("progressBar");
const boostBtn = document.getElementById("boost");

hamster.addEventListener("click", () => {
  if (energy > 0) {
    coins += profitPerTap;
    energy--;
    coinCount.textContent = coins.toLocaleString();
    energyDisplay.textContent = energy;

    // animatsiya
    hamster.style.transform = "scale(0.9)";
    setTimeout(() => hamster.style.transform = "scale(1)", 100);

    // progress barni biroz oshirish
    const width = Math.min((coins % 1000) / 10, 100);
    progressBar.style.width = width + "%";
  }
});

boostBtn.addEventListener("click", () => {
  if (energy < maxEnergy) {
    energy = maxEnergy;
    energyDisplay.textContent = energy;
  }
});
