//Remove errors
const errorsMsg = document.querySelector(".errors");
const backDrop = document.querySelector(".backdrop");
errorsMsg.addEventListener("click", () => {
  errorsMsg.style.display = "none";
  backDrop.style.display = "none";
});
backDrop.addEventListener("click", () => {
  backDrop.style.display = "none";
});
//PreventFefault
