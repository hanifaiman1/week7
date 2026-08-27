const form = document.getElementById("mortgage-form");

const amountInput = document.getElementById("mortgage-amount");
const termInput = document.getElementById("mortgage-term");
const rateInput = document.getElementById("interest-rate");

const emptyResults = document.getElementById("empty-results");
const calculatedResults = document.getElementById("calculated-results");

const monthlyPayment = document.getElementById("monthly-payment");
const totalPayment = document.getElementById("total-payment");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const amount = Number(amountInput.value);
    const years = Number(termInput.value);
    const annualRate = Number(rateInput.value);

    const mortgageType = document.querySelector(
        'input[name="mortgage-type"]:checked'
    );

    if (amount <= 0 || years <= 0 || annualRate < 0 || !mortgageType) {
        alert("Please complete all fields correctly.");
        return;
    }

    const monthlyRate = annualRate / 100 / 12;
    const numberOfPayments = years * 12;

    let monthly;

    if (mortgageType.value === "repayment") {

        monthly =
            (amount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    } else {

        monthly = amount * monthlyRate;
    }

    const total = monthly * numberOfPayments;

    monthlyPayment.textContent =
        "£" + monthly.toFixed(2);

    totalPayment.textContent =
        "£" + total.toFixed(2);

    emptyResults.hidden = true;
    calculatedResults.hidden = false;
});
const clearButton = document.querySelector(".clear-button");

clearButton.addEventListener("click", function () {

    form.reset();

    amountInput.value = "";
    termInput.value = "";
    rateInput.value = "";

    calculatedResults.hidden = true;
    emptyResults.hidden = false;
});