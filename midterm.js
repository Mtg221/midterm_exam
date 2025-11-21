document.querySelectorAll('.buy-button').forEach(btn =>
  btn.onclick = () => alert(`You bought: ${btn.closest('.card').querySelector('h3').textContent}`)
);
