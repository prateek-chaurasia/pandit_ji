const form = document.querySelector('#booking-form');
const message = document.querySelector('#form-message');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.preferred_date) data.preferred_date = null;
  if (!data.details) data.details = null;
  message.textContent = 'अनुरोध भेजा जा रहा है…';
  try {
    const response = await fetch('/api/bookings', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
    if (!response.ok) throw new Error();
    form.reset(); message.textContent = 'धन्यवाद! आपका अनुरोध सुरक्षित रूप से भेज दिया गया है।';
  } catch { message.textContent = 'अनुरोध नहीं भेजा जा सका। कृपया WhatsApp से संपर्क करें।'; }
});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
