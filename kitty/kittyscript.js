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

const shop1 = document.getElementById("energydrink");
const shop2 = document.getElementById("workkitty");
const shop3 = document.getElementById("-1");

let puppycount = 0;
let kittycount = 0;

async function autoRefresh() {
  kittycount = await loadCount("kittypoints")
  puppycount = await loadCount("puppypoints")
  render(kittycount, pointcounter1);
  render(puppycount, pointcounter2);
}
autoRefresh()
setInterval(autoRefresh(), 10000);

sidebar.classList.toggle("closed");

shop1.addEventListener("click", () => {
  puppycount = puppycount - 5;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter2);
});

shop2.addEventListener("click", () => {
  puppycount = puppycount - 2;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter2);
});

kittyplus1Btn.addEventListener("click", () => {
  kittycount = kittycount + 1;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter1);
});

kittyplus5Btn.addEventListener("click", () => {
  kittycount = kittycount + 5;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter1);
});

kittyplus10Btn.addEventListener("click", () => {
  kittycount = kittycount + 10;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter1);
});

kittyminus1Btn.addEventListener("click", () => {
  kittycount = kittycount - 1;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter1);
});

kittyminus5Btn.addEventListener("click", () => {
  kittycount = kittycount - 5;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter1);
});

kittyminus10Btn.addEventListener("click", () => {
  kittycount = kittycount - 10;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter1);
});

sidebartoggle.addEventListener("click", () => {
  sidebar.classList.toggle("closed");
});
