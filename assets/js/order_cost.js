function calculateAmount() {
  const price = parseFloat(document.getElementById('product').value);
  const count = parseInt(document.getElementById('count').value);
  const messageField = document.getElementById('message');

  if (isNaN(count) || count <= 0) {
    messageField.textContent = "Enter the correct quantity!";
    messageField.className = "error";
    return;
  }

  const sum = price * count;
    messageField.innerHTML = 'Total amount: ' + sum.toFixed(2) + ' $' + '<br>' + '<a href="discount.html?amount=' + encodeURIComponent(sum.toFixed(2)) + '">Calculate Discount</a>';
    messageField.className = "result";
  }