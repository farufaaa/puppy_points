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

const shop1 = document.getElementById("moresleeppuppy");
const shop2 = document.getElementById("lessworkkitty");
const shop3 = document.getElementById("-1");

let puppycount = 0;
let kittycount = 0;

async function autoRefresh() {
  kittycount = await loadCount("kittypoints")
  puppycount = await loadCount("puppypoints")
  render(kittycount, pointcounter2);
  render(puppycount, pointcounter1);
}
setInterval('autoRefresh()', 10000);

autoRefresh()


shop1.addEventListener("click", () => {
  kittycount = kittycount - 2;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter2);
});

shop2.addEventListener("click", () => {
  kittycount = kittycount - 4;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter2);
});

shop3.addEventListener("click", () => {
  kittycount = kittycount - 1;
  buttonClicked(kittycount, "kittypoints")
  render(kittycount, pointcounter2);
});

puppyplus1Btn.addEventListener("click", () => {
  puppycount = puppycount + 1;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter1);
});

puppyplus5Btn.addEventListener("click", () => {
  puppycount = puppycount + 5;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter1);
});

puppyplus10Btn.addEventListener("click", () => {
  puppycount = puppycount + 10;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter1);
});

puppyminus1Btn.addEventListener("click", () => {
  puppycount = puppycount - 1;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter1);
});

puppyminus5Btn.addEventListener("click", () => {
  puppycount = puppycount - 5;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter1);
});

puppyminus10Btn.addEventListener("click", () => {
  puppycount = puppycount - 10;
  buttonClicked(puppycount, "puppypoints")
  render(puppycount, pointcounter1);
});

sidebartoggle.addEventListener("click", () => {
  sidebar.classList.toggle("closed");
});

sidebar.classList.toggle("closed");