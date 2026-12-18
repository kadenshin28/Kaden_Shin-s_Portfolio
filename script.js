const stars = document.getElementById("stars");
const moon = document.getElementById("moon");
const sun = document.getElementById("sun");
const shooting = document.querySelector(".shooting-star");

function updateSky() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  const mix = (night, day) => Math.round(night + (day - night) * p);

  document.body.style.backgroundColor =
    `rgb(${mix(3, 191)}, ${mix(5, 227)}, ${mix(15, 255)})`;
  document.body.style.color = p > 0.55 ? "#14213d" : "#eef2ff";

  stars.style.opacity = 1 - p * 1.5;
  stars.style.backgroundPosition = `0 ${-window.scrollY * 0.3}px`;
  if (shooting) shooting.style.visibility = p > 0.5 ? "hidden" : "visible";

  moon.style.transform = `translate(${-p * 50}vw, ${p * 90}vh)`;
sun.style.transform = `translate(${p * 25}vw, ${-p * 85}vh)`;
}

window.addEventListener("scroll", updateSky);
window.addEventListener("resize", updateSky);
updateSky();
document.querySelectorAll(".skills").forEach((list) => {
  const row = document.createElement("div");
  row.className = "carousel";
  list.before(row);

  function makeArrow(symbol, label, direction) {
    const button = document.createElement("button");
    button.className = "arrow";
    button.textContent = symbol;
    button.setAttribute("aria-label", label);
    button.addEventListener("click", () => {
      list.scrollBy({ left: direction * 200 });
    });
    return button;
  }

  row.append(
    makeArrow("‹", "Scroll left", -1),
    list,
    makeArrow("›", "Scroll right", 1)
  );
});
document.querySelectorAll(".carousel").forEach((carousel) => {
  const list = carousel.querySelector("ul");
  const [leftBtn, rightBtn] = carousel.querySelectorAll("button");

  function updateArrows() {
    const canGoLeft = list.scrollLeft > 1;
    const canGoRight = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
    leftBtn.style.visibility = canGoLeft ? "visible" : "hidden";
    rightBtn.style.visibility = canGoRight ? "visible" : "hidden";
  }

  list.addEventListener("scroll", updateArrows);
  window.addEventListener("resize", updateArrows);
  updateArrows();
});