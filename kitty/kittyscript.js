const gp = document.getElementById("goodpuppy")
const bp = document.getElementById("badpuppy")
const kittysidebar = document.getElementById("kittysidebar")
const kittysidebartoggle = document.getElementById("kittysidebar-toggle")
const kittypoints = document.getElementById("kittycount");
const currentpuppypoints = document.getElementById("currentpuppycount");
const kittyplus1Btn = document.getElementById("kittyplus1-btn");
const kittyplus5Btn = document.getElementById("kittyplus5-btn");
const kittyplus10Btn = document.getElementById("kittyplus10-btn");
const kittyminus1Btn = document.getElementById("kittyminus1-btn");
const kittyminus5Btn = document.getElementById("kittyminus5-btn");
const kittyminus10Btn = document.getElementById("kittyminus10-btn");

let count = 0;

function autoRefresh() {
  loadCount("kittypoints", kittypoints)
  loadCount("puppypoints", currentpuppypoints)
  //render();
}
setInterval('autoRefresh()', 10000);

kittysidebar.addEventListener("click", () => {
  kittysidebar.classList.toggle("active");
});

kittyplus1Btn.addEventListener("click", () => {
  count = count + 1;
  buttonClicked("kittypoints", kittypoints)
});

kittyplus5Btn.addEventListener("click", () => {
  count = count + 5;
  buttonClicked("kittypoints", kittypoints)
});

kittyplus10Btn.addEventListener("click", () => {
  count = count + 10;
  buttonClicked("kittypoints", kittypoints)
});

kittyminus1Btn.addEventListener("click", () => {
  count = count - 1;
  buttonClicked("kittypoints", kittypoints)
});

kittyminus5Btn.addEventListener("click", () => {
  count = count - 5;
  buttonClicked("kittypoints", kittypoints)
});

kittyminus10Btn.addEventListener("click", () => {
  count = count - 10;
  buttonClicked("kittypoints", kittypoints)
});

kittysidebartoggle.addEventListener("click", () => {
  kittysidebar.classList.toggle("closed");
});

kittysidebar.classList.toggle("closed");
loadCount("kittypoints", kittypoints);
loadCount("puppypoints", currentpuppypoints)
render(kittypoints);