const initialAmount = new URLSearchParams(window.location.search).get("amount");
if (initialAmount !== null) {
    document.getElementById("amount").value = initialAmount;
}

function calculateDiscount() {
    const amountInput = document.getElementById("amount");
    const loyaltyCardInput = document.getElementById("loyalty-card");
    const message = document.getElementById("message");
    const rawAmount = amountInput.value.trim().replace(",", ".");
    const amount = Number(rawAmount);

    if (rawAmount === "" || !Number.isFinite(amount) || amount < 0) {
        message.textContent = "Enter the correct amount!";
        message.className = "error";
        return;
    }

    const hasDiscount = amount > 20 || loyaltyCardInput.checked;
    const discount = hasDiscount ? amount * 0.15 : 0;
    const total = amount - discount;
    const currency = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    });

    message.textContent = hasDiscount
        ? "Discount: " + currency.format(discount) + ". Total to pay: " + currency.format(total) + "."
        : "No discount. Total to pay: " + currency.format(total) + ".";
    message.className = "result";
}

const howItWorksLink = document.getElementById("how-it-works-link");
const howItWorksDialog = document.getElementById("how-it-works-dialog");
const closeHelpDialogButton = document.getElementById("close-help-dialog");

howItWorksLink.addEventListener("click", (event) => {
    event.preventDefault();
    howItWorksDialog.classList.remove("is-closing");
    howItWorksDialog.showModal();
});

function closeHelpDialog() {
    if (!howItWorksDialog.open || howItWorksDialog.classList.contains("is-closing")) {
        return;
    }

    howItWorksDialog.classList.add("is-closing");
    window.setTimeout(() => {
        howItWorksDialog.close();
        howItWorksDialog.classList.remove("is-closing");
    }, 180);
}

closeHelpDialogButton.addEventListener("click", closeHelpDialog);
howItWorksDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeHelpDialog();
});