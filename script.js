const pages = [...document.querySelectorAll('.page')];
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const jump = document.getElementById('jump');
let current = 0;
let timer;

// อัปเดตปุ่มและชื่อหน้าบนแถบ
function show(i) {
  current = i;
  jump.selectedIndex = i;
  prev.disabled = i === 0;
  next.disabled = i === pages.length - 1;
}

function go(i) {
  show(i);
  pages[i].scrollIntoView();
}

// หาว่าตอนนี้ผู้ใช้อ่านหน้าไหนอยู่
function detect() {
  let i = 0;
  pages.forEach((page, n) => {
    if (page.getBoundingClientRect().top <= window.innerHeight / 2) i = n;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    i = pages.length - 1;
  }
  show(i);
}

prev.addEventListener('click', () => go(current - 1));
next.addEventListener('click', () => go(current + 1));
jump.addEventListener('change', () => go(jump.selectedIndex));
window.addEventListener('scroll', () => {
  clearTimeout(timer);
  timer = setTimeout(detect, 120);
}, { passive: true });
window.addEventListener('load', detect);
detect();
