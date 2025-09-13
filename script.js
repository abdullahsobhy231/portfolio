// زرار العودة للأعلى
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  const y = window.scrollY || document.documentElement.scrollTop;
  topBtn.style.display = y > 240 ? 'block' : 'none';
});
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// فاليديشن بسيطة للفورم
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const msg = form.elements.message.value.trim();
  if (!name || !email || !msg) {
    alert('please fill all fields');
    return false;
  }
  alert('message sent successfully');
  form.reset();
  return false;
}
