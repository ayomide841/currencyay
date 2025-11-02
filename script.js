const currencies = ["USD", "EUR", "GBP", "NGN", "JPY", "CAD", "AUD"];

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const convertBtn = document.getElementById("convert");
const result = document.getElementById("result");

currencies.forEach(currency => {
  const option1 = document.createElement("option");
  const option2 = document.createElement("option");
  option1.value = option2.value = currency;
  option1.textContent = option2.textContent = currency;
  fromCurrency.appendChild(option1);
  toCurrency.appendChild(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "NGN";

convertBtn.addEventListener("click", () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amountVal = amount.value;

  if (amountVal === "" || amountVal <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const converted = (amountVal * rate).toFixed(2);
      result.textContent = `${amountVal} ${from} = ${converted} ${to}`;
    })
    .catch(() => {
      result.textContent = "Error fetching exchange rates.";
    });
});