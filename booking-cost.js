(() => {
  const panel = document.querySelector('.booking-cost');
  const [spend, bookings] = panel.querySelectorAll('input');
  const result = panel.querySelector('output');
  const currency = new Intl.NumberFormat(document.documentElement.lang, {
    style: 'currency', currency: 'AMD', maximumFractionDigits: 2, minimumFractionDigits: 0
  });
  function calculate() {
    const amount = spend.valueAsNumber;
    const count = bookings.valueAsNumber;
    result.textContent = Number.isSafeInteger(amount) && amount >= 0 && Number.isSafeInteger(count) && count > 0
      ? result.dataset.label + ' · ' + currency.format(amount / count)
      : result.dataset.empty;
  }
  panel.addEventListener('input', calculate);
  calculate();
  panel.hidden = false;
})();
