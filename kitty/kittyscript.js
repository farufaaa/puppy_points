const gp = document.getElementById("goodpuppy")
const bp = document.getElementById("badpuppy")
const sidebar = document.getElementById("sidebar")
const sidebartoggle = document.getElementById("sidebar-toggle")
const pointcounter1 = document.getElementById("pointcounter1");
const pointcounter2 = document.getElementById("pointcounter2");
const kittyplus1Btn = document.getElementById("kittyplus1-btn");
const kittyplus5Btn = document.getElementById("kittyplus5-btn");
const kittyplus10Btn = document.getElementById("kittyplus10-btn");
const kittyminus1Btn = document.getElementById("kittyminus1-btn");
const kittyminus5Btn = document.getElementById("kittyminus5-btn");
const kittyminus10Btn = document.getElementById("kittyminus10-btn");

let count = 0;

function autoRefresh() {
  loadCount("kittypoints", pointcounter1)
  loadCount("puppypoints", pointcounter2)
  //render();
}
setInterval('autoRefresh()', 10000);

sidebar.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

kittyplus1Btn.addEventListener("click", () => {
  count = count + 1;
  buttonClicked("kittypoints", pointcounter1)
});

kittyplus5Btn.addEventListener("click", () => {
  count = count + 5;
  buttonClicked("kittypoints", pointcounter1)
});

kittyplus10Btn.addEventListener("click", () => {
  count = count + 10;
  buttonClicked("kittypoints", pointcounter1)
});

kittyminus1Btn.addEventListener("click", () => {
  count = count - 1;
  buttonClicked("kittypoints", pointcounter1)
});

kittyminus5Btn.addEventListener("click", () => {
  count = count - 5;
  buttonClicked("kittypoints", pointcounter1)
});

kittyminus10Btn.addEventListener("click", () => {
  count = count - 10;
  buttonClicked("kittypoints", pointcounter1)
});

sidebartoggle.addEventListener("click", () => {
  sidebar.classList.toggle("closed");
});

sidebar.classList.toggle("closed");
loadCount("kittypoints", pointcounter1);
loadCount("puppypoints", pointcounter2);
render(pointcounter1);