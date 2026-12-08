const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const videoPicker = document.getElementById('video-picker');
const videoGrid = document.getElementById('video-grid');
const objectUrls = [];

videoPicker?.addEventListener('change', event => {
  const files = Array.from(event.target.files || []).filter(file => file.type.startsWith('video/'));
  if (!files.length) return;

  if (videoGrid.querySelector('.video-empty')) videoGrid.innerHTML = '';

  files.forEach(file => {
    const source = URL.createObjectURL(file);
    objectUrls.push(source);
    const card = document.createElement('article');
    card.className = 'video-card';

    const video = document.createElement('video');
    video.controls = true;
    video.preload = 'metadata';
    video.src = source;

    const title = document.createElement('h4');
    title.textContent = file.name.replace(/\.[^/.]+$/, '');

    card.append(video, title);
    videoGrid.append(card);
  });
});

// Release local preview URLs when the visitor leaves the page.
window.addEventListener('beforeunload', () => objectUrls.forEach(URL.revokeObjectURL));
