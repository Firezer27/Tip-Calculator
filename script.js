const calculateButton = document.querySelector(".calculate-btn");
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const Total = document.querySelector(".total");

calculateButton.addEventListener("click", function (event) {
  event.preventDefault();
  calculate();
});

function calculate() {
  const billValue = Number(billInput.value);
  const tipValue = Number(tipInput.value);

  const totalValue = billValue + (billValue * tipValue) / 100;

  Total.textContent = totalValue;
}
