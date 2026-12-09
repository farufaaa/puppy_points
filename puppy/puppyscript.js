const gp = document.getElementById("goodpuppy")
const bp = document.getElementById("badpuppy")
const puppysidebar = document.getElementById("puppysidebar")
const puppysidebartoggle = document.getElementById("puppysidebar-toggle")
const puppypoints = document.getElementById("puppycount");
const currentkittycount = document.getElementById("currentkittycount");
const puppyplus1Btn = document.getElementById("puppyplus1-btn");
const puppyplus5Btn = document.getElementById("puppyplus5-btn");
const puppyplus10Btn = document.getElementById("puppyplus10-btn");
const puppyminus1Btn = document.getElementById("puppyminus1-btn");
const puppyminus5Btn = document.getElementById("puppyminus5-btn");
const puppyminus10Btn = document.getElementById("puppyminus10-btn");

let count = 0;

function autoRefresh() {
  loadCount("puppypoints", puppypoints)
  //render();
}
setInterval('autoRefresh()', 10000);

puppyplus1Btn.addEventListener("click", () => {
  count = count + 1;
  buttonClicked("puppypoints", puppypoints)
});

puppyplus5Btn.addEventListener("click", () => {
  count = count + 5;
  buttonClicked("puppypoints", puppypoints)
});

puppyplus10Btn.addEventListener("click", () => {
  count = count + 10;
  buttonClicked("puppypoints", puppypoints)
});

puppyminus1Btn.addEventListener("click", () => {
  count = count - 1;
  buttonClicked("puppypoints", puppypoints)
});

puppyminus5Btn.addEventListener("click", () => {
  count = count - 5;
  buttonClicked("puppypoints", puppypoints)
});

puppyminus10Btn.addEventListener("click", () => {
  count = count - 10;
  buttonClicked("puppypoints", puppypoints)
});
puppysidebartoggle.addEventListener("click", () => {
  puppysidebar.classList.toggle("closed");
});

puppysidebar.classList.toggle("closed");
loadCount("kittypoints", currentkittycount);
loadCount("puppypoints", puppypoints);
render(puppypoints);