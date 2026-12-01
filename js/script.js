document.addEventListener('DOMContentLoaded', () => {
  const readMoreBtn = document.getElementById('read-more-btn');
  if (!readMoreBtn) return;

  const text = readMoreBtn.querySelector('span:first-child');
  const arrow = readMoreBtn.querySelector('span:last-child');

  readMoreBtn.addEventListener('mouseenter', () => {
    text.classList.remove('text-indigo-700');
    text.classList.add('text-indigo-900');
    arrow.classList.remove('text-indigo-800');
    arrow.classList.add('text-indigo-900');
  });

  readMoreBtn.addEventListener('mouseleave', () => {
    text.classList.remove('text-indigo-900');
    text.classList.add('text-indigo-700');
    arrow.classList.remove('text-indigo-900');
    arrow.classList.add('text-indigo-800');
  });

  readMoreBtn.addEventListener('click', () => {
    alert('Read more clicked!');
  });

  readMoreBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      readMoreBtn.click();
    }
  });
});