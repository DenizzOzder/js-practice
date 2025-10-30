class Currency {
  constructor() {
    this.url =
      "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_PVwZoQsrCWcWrFnS3UPi1nhf4V9RK9eTT0znvI3a&";
  }
  async exchange(amount, firstCurrency, secondCurrency, resultInput) {
    const response = await fetch(`${this.url}base_currency=${firstCurrency}`);
    const data = await response.json();
    const result = amount * data.data[secondCurrency];
    resultInput.value = result.toFixed(2);
    console.log(result);
  }
}
