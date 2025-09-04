// ====== Гра: Натисни правильну клавішу ======
const keys = ["a", "s", "d", "f", "g", "h", "j", "k", "l", "z"];
let currentKeyIndex = 0;

const keyDisplay = document.getElementById("key");
const newGameBtn = document.getElementById("new-game");

function setNextKey() {
  if (currentKeyIndex >= keys.length) {
    PNotify.success({ text: "🎉 Вітаємо! Ви пройшли гру!" });
    currentKeyIndex = 0;
  }
  keyDisplay.textContent = keys[currentKeyIndex];
}

setNextKey();

document.addEventListener("keydown", (event) => {
  const pressedKey = event.key.toLowerCase();
  if (pressedKey === keys[currentKeyIndex]) {
    currentKeyIndex++;
    setNextKey();
  } else {
    PNotify.error({
      text: `❌ Неправильна клавіша: ${pressedKey}`,
    });
  }
});

document.addEventListener("keypress", (event) => {
  event.preventDefault();
});

newGameBtn.addEventListener("click", () => {
  currentKeyIndex = 0;
  setNextKey();
  PNotify.info({ text: "🔁 Нова гра розпочата" });
});

// ====== Графік продажів ======
const chartData = {
  labels: Array.from({ length: 30 }, (_, i) => (i + 1).toString()),
  datasets: [
    {
      label: "Продажі за останній місяць",
      data: [
        150, 220, 180, 200, 250, 300, 280, 350, 400, 380,
        420, 450, 500, 550, 600, 650, 700, 750, 800, 850,
        900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300, 1350
      ],
      backgroundColor: "rgba(33, 150, 243, 0.2)",
      borderColor: "#2196f3",
      borderWidth: 2,
      tension: 0.3,
      fill: true,
    }
  ]
};

const ctx = document.getElementById("sales-chart").getContext("2d");

new Chart(ctx, {
  type: "line",
  data: chartData,
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "День місяця"
        }
      },
      y: {
        title: {
          display: true,
          text: "Продажі (грн)"
        },
        beginAtZero: true
      }
    }
  }
});
