// JavaScript

// console.log('Hello world!');

const targetColor = document.getElementById("targetColor");
const userColor = document.getElementById("userColor");

const rSlider = document.getElementById("rSlider");
const gSlider = document.getElementById("gSlider");
const bSlider = document.getElementById("bSlider");

const rValue = document.getElementById("rValue");
const gValue = document.getElementById("gValue");
const bValue = document.getElementById("bValue");

const result = document.getElementById("result");

// ランダムな正解色を作る
function createTarget() {
  return {
    r: Math.floor(Math.random() * 256),
    g: Math.floor(Math.random() * 256),
    b: Math.floor(Math.random() * 256),
  };
}

let target = createTarget();

function applyTargetColor() {
  targetColor.style.backgroundColor = `rgb(${target.r}, ${target.g}, ${target.b})`;
}

applyTargetColor();

const sliderBaseBg = "linear-gradient(90deg, rgba(108, 224, 195, 0.5), rgba(255, 182, 95, 0.5))";

function setSliderMarker(slider, value, color) {
  const percent = (value / 255) * 100;
  const band = 0.8;
  const start = Math.max(0, percent - band);
  const end = Math.min(100, percent + band);
  slider.style.background = `${sliderBaseBg}, linear-gradient(90deg, transparent ${start}%, ${color} ${percent}%, ${color} ${end}%, transparent ${end}%)`;
}

function clearSliderMarkers() {
  [rSlider, gSlider, bSlider].forEach(slider => {
    slider.style.background = sliderBaseBg;
  });
}

// スライダー変更時の処理
function updateUserColor() {
  const r = rSlider.value;
  const g = gSlider.value;
  const b = bSlider.value;

  rValue.textContent = r;
  gValue.textContent = g;
  bValue.textContent = b;

  userColor.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

[rSlider, gSlider, bSlider].forEach(slider =>
  slider.addEventListener("input", updateUserColor)
);

// 色差計算（ユークリッド距離）
function colorDistance(c1, c2) {
  return Math.sqrt(
    (c1.r - c2.r) ** 2 +
    (c1.g - c2.g) ** 2 +
    (c1.b - c2.b) ** 2
  );
}

// 判定ボタン押下時の処理
const rgbInfo = document.getElementById("rgbInfo");

function handleCheck() {
  const user = {
    r: Number(rSlider.value),
    g: Number(gSlider.value),
    b: Number(bSlider.value),
  };

  const dist = colorDistance(target, user);

  let message = "Try Again";
  let status = "try";
  if (dist < 20) {
    message = "Perfect!";
    status = "perfect";
  } else if (dist < 50) {
    message = "Good!";
    status = "good";
  }

  result.textContent = `色差: ${dist.toFixed(1)} → ${message}`;
  result.className = `result ${status}`;

  setSliderMarker(rSlider, target.r, "var(--channel-r)");
  setSliderMarker(gSlider, target.g, "var(--channel-g)");
  setSliderMarker(bSlider, target.b, "var(--channel-b)");

  // ★ ここが追加部分
  rgbInfo.innerHTML = `
    <strong>正解の色</strong><br>
    RGB(${target.r}, ${target.g}, ${target.b})<br><br>

    <strong>あなたの色</strong><br>
    RGB(${user.r}, ${user.g}, ${user.b})
  `;
}

document.getElementById("checkBtn").addEventListener("click", handleCheck);

function resetGame() {
  target = createTarget();
  applyTargetColor();
  rSlider.value = 128;
  gSlider.value = 128;
  bSlider.value = 128;
  updateUserColor();
  result.textContent = "";
  result.className = "result";
  rgbInfo.innerHTML = "";
  clearSliderMarkers();
}

document.getElementById("nextBtn").addEventListener("click", resetGame);

// 初期表示
updateUserColor();
clearSliderMarkers();
