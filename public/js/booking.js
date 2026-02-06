const cards = document.querySelectorAll(".carCard");
const carInput = document.getElementById("carInput");

const sumCar = document.getElementById("sumCar");
const sumPrice = document.getElementById("sumPrice");
const sumDays = document.getElementById("sumDays");
const sumTotal = document.getElementById("sumTotal");
const daysInput = document.getElementById("days");

let selectedPrice = 0;

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("ring-2","ring-yellow-400"));
    card.classList.add("ring-2","ring-yellow-400");

    const car = card.dataset.car;
    selectedPrice = Number(card.dataset.price);

    carInput.value = car;
    sumCar.innerText = car;
    sumPrice.innerText = "₹" + selectedPrice;

    calc();
  });
});

function calc() {
  const d = Number(daysInput.value) || 0;
  sumDays.innerText = d;
  sumTotal.innerText = "₹" + (d * selectedPrice);
}

daysInput.addEventListener("input", calc);