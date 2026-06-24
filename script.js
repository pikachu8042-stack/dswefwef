const logo = document.querySelector(".hero img");

logo.addEventListener("animationend", () => {
  logo.style.pointerEvents = "auto";
});