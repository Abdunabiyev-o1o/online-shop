document.addEventListener("DOMContentLoaded", () => {
  let input = document.querySelector("#searchInput");
  let cards = document.querySelectorAll(".card");
  let container = document.querySelector(".container");
  let totalEl = document.querySelector(".total-box b");

  let total = 0;

  input.addEventListener("input", () => {
    let search = input.value.toLowerCase().trim();

    cards.forEach(card => {
      let name = card.querySelector("h3").textContent.toLowerCase();

      if (name.includes(search)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });

  container.addEventListener("click", (e) => {
    let card = e.target.closest(".card");
    if (!card) return;

    let price = Number(card.getAttribute("data-price"));
    let num = card.querySelector(".num");

    if (e.target.classList.contains("plus")) {
      num.textContent = Number(num.textContent) + 1;
      total += price;
      totalEl.textContent = total;
    }

    if (e.target.classList.contains("minus")) {
      if (Number(num.textContent) > 0) {
        num.textContent = Number(num.textContent) - 1;
        total -= price;

        if (total < 0) total = 0;

        totalEl.textContent = total;
      }
    }
  });

  document.querySelector(".total-box .btn").addEventListener("click", () => {
    alert("Umumiy total: " + total + " $");
  });
});