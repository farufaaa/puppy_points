const gp = document.getElementById("goodpuppy")
const bp = document.getElementById("badpuppy")
const sidebar = document.getElementById("sidebar")
const sidebartoggle = document.getElementById("sidebar-toggle")
const pointcounter1 = document.getElementById("pointcounter1");
const pointcounter2 = document.getElementById("pointcounter2");
const puppyplus1Btn = document.getElementById("puppyplus1-btn");
const puppyplus5Btn = document.getElementById("puppyplus5-btn");
const puppyplus10Btn = document.getElementById("puppyplus10-btn");
const puppyminus1Btn = document.getElementById("puppyminus1-btn");
const puppyminus5Btn = document.getElementById("puppyminus5-btn");
const puppyminus10Btn = document.getElementById("puppyminus10-btn");

let count = 0;

function autoRefresh() {
  loadCount("kittypoints", pointcounter1)
  loadCount("puppypoints", pointcounter2)
  //render();
}
setInterval('autoRefresh()', 10000);

puppyplus1Btn.addEventListener("click", () => {
  count = count + 1;
  buttonClicked("puppypoints", pointcounter1)
});

puppyplus5Btn.addEventListener("click", () => {
  count = count + 5;
  buttonClicked("puppypoints", pointcounter1)
});

puppyplus10Btn.addEventListener("click", () => {
  count = count + 10;
  buttonClicked("puppypoints", pointcounter1)
});

puppyminus1Btn.addEventListener("click", () => {
  count = count - 1;
  buttonClicked("puppypoints", pointcounter1)
});

puppyminus5Btn.addEventListener("click", () => {
  count = count - 5;
  buttonClicked("puppypoints", pointcounter1)
});

puppyminus10Btn.addEventListener("click", () => {
  count = count - 10;
  buttonClicked("puppypoints", pointcounter1)
});

sidebartoggle.addEventListener("click", () => {
  sidebar.classList.toggle("closed");
});

sidebar.classList.toggle("closed");
loadCount("puppypoints", pointcounter1);
loadCount("kittypoints", pointcounter2);
render(pointcounter1);