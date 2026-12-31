// Subtle pointer parallax variables (safe without jQuery).
document.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 30;
  const y = (event.clientY / window.innerHeight - 0.5) * -30;
  document.documentElement.style.setProperty("--ry", `${x}deg`);
  document.documentElement.style.setProperty("--rx", `${y}deg`);
});
