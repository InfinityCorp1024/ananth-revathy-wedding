const countdowns = [
  {element: document.getElementById('wedding-countdown'), time: new Date('2027-03-15T10:15:00+05:30').getTime(), label:'OUR WEDDING DAY'},
  {element: document.getElementById('reception-countdown'), time: new Date('2027-03-16T17:00:00+05:30').getTime(), label:'OUR RECEPTION DAY'}
];
function updateCountdowns() {
  for (const {element, time, label} of countdowns) {
    const remaining = time - Date.now();
    if (remaining <= 0) { element.textContent = label; continue; }
    const s = Math.floor(remaining / 1000);
    element.textContent = `${Math.floor(s / 86400)} DAYS  ·  ${Math.floor(s % 86400 / 3600)} HRS  ·  ${Math.floor(s % 3600 / 60)} MIN  ·  ${s % 60} SEC`;
  }
}
updateCountdowns();
setInterval(updateCountdowns, 1000);
