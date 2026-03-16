//Exit from cookie
const deleteBtn = document.querySelector(".btn_exit");
deleteBtn.addEventListener("click", () => {
  document.cookie = "uname='';expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  window.location.assign("login");
});

