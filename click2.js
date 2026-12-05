
const dragon1 = document.getElementById("dragon1");
const dragon2 = document.getElementById("dragon2");

dragon1.addEventListener("click", () => {
  dragon2.classList.remove("hidden");
  dragon1.classList.add("hidden");
});


