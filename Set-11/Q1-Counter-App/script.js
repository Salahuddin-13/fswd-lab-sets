let count = 0;

const countEl = document.getElementById('count');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');

function updateDisplay() {
  countEl.textContent = count;
}

incrementBtn.addEventListener('click', () => {
  count += 1;
  updateDisplay();
});

decrementBtn.addEventListener('click', () => {
  count -= 1;
  updateDisplay();
});
