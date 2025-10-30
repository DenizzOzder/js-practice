const amountInput = document.querySelector("#currency");
const firstOption = document.querySelector("#currencyFrom");
const secondOption = document.querySelector("#currencyTo");
const resultInput = document.querySelector("#result");
const clear = document.querySelector("#clear");
const currency = new Currency();

runEventListeners();

function runEventListeners() {
  amountInput.addEventListener("change", exchange);
  clear.addEventListener("click", clearFunc);
}
function exchange() {
  const amount = parseFloat(amountInput.value);
  const firstSelect =
    firstOption.options[firstOption.selectedIndex].textContent;
  const secondSelect =
    secondOption.options[secondOption.selectedIndex].textContent;
  currency.exchange(amount, firstSelect, secondSelect, resultInput);
}

function clearFunc() {
  amountInput.value = "";
  resultInput.value = "";
  console.clear();
  console.log("TEMİZLENDİ");
}
