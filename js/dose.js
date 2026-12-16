const form = document.getElementById('dose');
const result = form.querySelector('output');
form.addEventListener('input', () => { result.value = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const [ml, litres, water] = Array.from(form.querySelectorAll('input'), field => field.valueAsNumber);
  const amount = ml / litres * (water / 1000);
  if (!Number.isFinite(amount) || amount <= 0) {
    result.value = '请检查三个数值和单位。';
  } else if (amount < 0.01) {
    result.value = '原液不足 0.01 毫升，请核对单位，避免估量。';
  } else {
    result.value = '按标签比例，' + water + ' 毫升水需原液约 ' +
      Number(amount.toPrecision(6)) + ' 毫升。请核对量具刻度。';
  }
});
form.hidden = false;
