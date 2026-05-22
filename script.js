const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

// Проверяем сохранённую тему
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  themeIcon.src = 'images/sun.jpg';  // ← исправлено
  themeIcon.alt = 'Sun';
}

// Переключение темы
themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  
  if (body.classList.contains('dark')) {
    themeIcon.src = 'images/sun.jpg';  // ← исправлено
    themeIcon.alt = 'Sun';
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.src = 'images/moon.jpg';  // ← исправлено
    themeIcon.alt = 'Moon';
    localStorage.setItem('theme', 'light');
  }
});

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});