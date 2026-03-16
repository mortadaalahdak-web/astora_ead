// Start tabs js code
const Tab_one = document.querySelector(".tab_one");
const Tab_two = document.querySelector(".tab_two");
const Tab_three = document.querySelector(".tab_three");
const Container = document.querySelector(".container");
const Point_section = document.querySelector(".point");
const Cards_section = document.querySelector(".cards");
const Contact_section = document.querySelector(".contact");

// start switch mode code
const Card = document.querySelector(".card_login");
const Username = document.querySelector(".username");
const Logo = document.querySelector(".logo");
const Mode_icon = document.getElementById("Mode");
const Switch_Mode = document.getElementById("switch");
const Inner_text = document.getElementById("inner-text");

window.addEventListener("DOMContentLoaded", function () {
  const hour = new Date().getHours();

  // افتراضيًا الوضع الليلي مفعّل
  document.body.classList.add("dark-mode");
  Switch_Mode.classList.add("switch-active");
  Inner_text.classList.add("Inner-text-active");
  Container.classList.add("container_dark");
  Card.classList.add("card_dark");
  Username.classList.add("user_dark");
  Logo.classList.add("logo_dark");
  Inner_text.innerHTML = "مسائي";

  // إذا الوقت نهار يتم إزالة الوضع الليلي
  if (hour >= 6 && hour < 18) {
    document.body.classList.remove("dark-mode");
    Switch_Mode.classList.remove("switch-active");
    Inner_text.classList.remove("Inner-text-active");
    Container.classList.remove("container_dark");
    Card.classList.remove("card_dark");
    Username.classList.remove("user_dark");
    Logo.classList.remove("logo_dark");
    Inner_text.innerHTML = "صباحي";
  }
});

// التبديل اليدوي عند الضغط على أيقونة الوضع
Mode_icon.onclick = function () {
  document.body.classList.toggle("dark-mode");
  Switch_Mode.classList.toggle("switch-active");
  Inner_text.classList.toggle("Inner-text-active");
  Container.classList.toggle("container_dark");
  Card.classList.toggle("card_dark");
  Username.classList.toggle("user_dark");
  Logo.classList.toggle("logo_dark");

  if (document.body.classList.contains("dark-mode")) {
    Inner_text.innerHTML = "مسائي";
  } else {
    Inner_text.innerHTML = "صباحي";
  }
};

// Btn back
const Btnpoint = document.querySelectorAll(".btn_point");
const Btncard = document.querySelectorAll(".btn_card");
const Btncontact = document.querySelector(".btn_contact");

Tab_one.addEventListener("click", () => {
  Container.style.display = "none";
  Point_section.style.display = "block";
});

Tab_two.addEventListener("click", () => {
  Container.style.display = "none";
  Cards_section.style.display = "block";
});

Tab_three.addEventListener("click", () => {
  Container.style.display = "none";
  Contact_section.style.display = "block";
});

Btnpoint.forEach((btn) => {
  btn.addEventListener("click", () => {
    Point_section.style.display = "none";
    Container.style.display = "block";
  });
});

Btncard.forEach((btn) => {
  btn.addEventListener("click", () => {
    Cards_section.style.display = "none";
    Container.style.display = "block";
  });
});

Btncontact.addEventListener("click", () => {
  Contact_section.style.display = "none";
  Container.style.display = "block";
});
