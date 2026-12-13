
const starfield = document.querySelector(".starfield");

// Create background stars
for (let i = 0; i < 125; i++) {
  const star = document.createElement("span");
  star.className = "star";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";

  starfield.appendChild(star);
}

// Mouse-follow glow
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (event) => {
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";

  // Create sparkle trail
  const sparkle = document.createElement("span");
  sparkle.className = "mouse-sparkle";
  sparkle.textContent = "✦";

  sparkle.style.left = event.clientX + "px";
  sparkle.style.top = event.clientY + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 800);
});
