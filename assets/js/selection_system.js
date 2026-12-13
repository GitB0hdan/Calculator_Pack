const calculateButton = document.getElementById('calculate');

calculateButton.addEventListener('click', () => {
  const selectedCut = document.querySelector('input[name="haircut"]:checked');
  const result = document.getElementById('result');

  if (!selectedCut) {
    result.textContent = 'Choose your haircut length!';
    result.classList.add('error');
    return;
  }

  result.classList.remove('error');
  const cutPrice = Number(selectedCut.value);
  const stylingPrice = document.getElementById('styling').checked ? 2 : 0;
  const sum = cutPrice + stylingPrice;
  const discountLink = document.createElement('a');
  discountLink.href = `discount.html?amount=${encodeURIComponent(sum.toFixed(2))}`;
  discountLink.textContent = 'Calculate Discount';

  result.textContent = `Final price: $${sum.toFixed(2)} `;
  result.appendChild(document.createElement('br'));
  result.appendChild(discountLink);
});