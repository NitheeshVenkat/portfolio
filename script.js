'use strict';

const root = document.documentElement;
const header = document.querySelector('.masthead');
const themeButton = header.querySelector('.theme');
const menu = header.querySelector('.menu');
const links = [...header.querySelectorAll('nav a, .talk')];
const sections = links.map(link => document.querySelector(link.hash));

// Browsers may ignore the download attribute between local files.
const resume = document.querySelector('.hero-actions [download]');
if (location.protocol === 'file:') {
  resume.removeAttribute('download');
  resume.target = '_blank';
  resume.rel = 'noopener';
  resume.title = 'Open resume (PDF)';
  resume.querySelector('use').setAttribute('href', '#out');
} else {
  resume.title = 'Download resume (PDF)';
}

function setTheme(night) {
  root.dataset.theme = night ? 'night' : 'day';
  themeButton.setAttribute('aria-pressed', String(night));
  themeButton.title = night ? 'Switch to day mode' : 'Switch to night mode';
  themeButton.setAttribute('aria-label', themeButton.title);
  document.querySelector('meta[name="theme-color"]').content = night ? '#030e18' : '#fcf6ed';
}

setTheme(root.dataset.theme === 'night');
themeButton.addEventListener('click', () => {
  setTheme(root.dataset.theme !== 'night');
  try { localStorage.setItem('nv-theme', root.dataset.theme); } catch {}
});

function setMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) links[0].focus({ preventScroll: true });
}

menu.addEventListener('click', () => setMenu(!header.classList.contains('expanded')));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));

let activeIndex = -1;
function updateHeader() {
  const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 3;
  let active = 0;
  for (const [index, section] of sections.entries()) {
    if (atEnd || section.getBoundingClientRect().top <= window.innerHeight * .32) active = index;
  }
  header.classList.toggle('scrolled', window.scrollY > 28);
  if (active !== activeIndex) {
    links[activeIndex]?.removeAttribute('aria-current');
    links[active].setAttribute('aria-current', 'location');
    activeIndex = active;
  }
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);

const stories = {
  traffic: {
    date: 'May – Jul 2026',
    text: [
      'A list of number plates is hard to trust without the footage behind it. I built a portal that keeps a marked frame of each detection so a reviewer can compare the extracted text with the original image.',
      'The Python pipeline uses OpenCV to read the video and YOLOv8 to locate vehicles. EasyOCR reads the plate region. A format check helps catch common mix-ups, such as the letter O and the digit zero, before the results reach the React dashboard.'
    ],
    stack: ['Python', 'OpenCV', 'YOLOv8', 'EasyOCR', 'React', 'MySQL']
  },
  chat: {
    date: 'Jun – Jul 2025',
    text: [
      'A customer might ask “How much does it cost?” when the FAQ calls the same topic “pricing.” During my internship at Ramco Systems, I built a chatbot to bridge that gap.',
      'I used semantic search to find the closest FAQ by meaning, then rephrased the answer for the customer. I built the chat interface in JavaScript and connected it to the search and response logic through Flask REST APIs.'
    ],
    stack: ['Python', 'Flask', 'Semantic search', 'Generative AI', 'JavaScript', 'HTML', 'CSS']
  },
  xray: {
    date: 'May – Jul 2026',
    text: [
      'For this academic project, I trained a convolutional neural network to identify patterns associated with pneumonia in chest X-rays.',
      'I used OpenCV to prepare the images and applied data augmentation to vary the training examples. I built the classifier with EfficientNetB0 in TensorFlow and Keras as an experiment in image classification.'
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB0', 'OpenCV']
  },
  cinema: {
    date: '2026',
    text: [
      'Sometimes you know how you want a movie to feel before you know what to watch. I built a recommendation tool that starts with two choices, mood and genre.',
      'I used JavaScript to match those preferences against a movie catalog stored in MongoDB. Viewers can change either preference to explore a different selection without searching for a specific title.'
    ],
    stack: ['JavaScript', 'MongoDB']
  }
};

const reader = document.querySelector('#project-dialog');
const projects = [...document.querySelectorAll('[data-project]')];
let currentProject = 0;
function textElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function readProject(index) {
  currentProject = index;
  const button = projects[index];
  const card = button.closest('.project');
  const key = button.dataset.project;
  const story = stories[key];
  reader.querySelector('.detail-image').src = card.querySelector('img').src;
  reader.querySelector('#detail-title').textContent = button.textContent.trim();
  reader.querySelector('.meta').textContent = card.querySelector('.meta').firstChild.textContent.trim() + ' / ' + story.date;
  reader.querySelector('.detail-story').replaceChildren(...story.text.map(p => textElement('p', p)));
  reader.querySelector('.stack').replaceChildren(...story.stack.map(t => textElement('li', t)));
  reader.querySelector('.repository').hidden = key !== 'chat';
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
  reader.querySelector('.close').focus({ preventScroll: true });
}
projects.forEach((button, index) => button.addEventListener('click', () => readProject(index)));
reader.querySelector('.next').addEventListener('click', () => readProject((currentProject + 1) % projects.length));
reader.querySelector('.close').addEventListener('click', () => reader.close());
reader.addEventListener('click', event => {
  if (event.target === reader) reader.close();
});

const clock = document.querySelector('.clock time');
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit'
});
function showTime() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = formatter.format(now);
}
showTime();
setInterval(showTime, 15000);
document.querySelector('#year').textContent = new Date().getFullYear();

const email = document.querySelector('.email-row a');
const feedback = document.querySelector('.feedback');
let feedbackTimeout;
document.querySelector('.copy').addEventListener('click', async () => {
  clearTimeout(feedbackTimeout);
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    feedback.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    feedback.textContent = 'Email selected — use Copy to save it';
  }
  feedbackTimeout = setTimeout(() => { feedback.textContent = ''; }, 3000);
});

// Audio is loaded only on request. Keep the off switch within reach while scrolling.
const soundButton = document.querySelector('.ambience');
const lake = new Audio();
if (lake.canPlayType('audio/mpeg')) {
  soundButton.hidden = false;
  lake.preload = 'none';
  lake.loop = true;
  lake.volume = 0.58;
  function reflectPlayback() {
    const playing = !lake.paused;
    soundButton.setAttribute('aria-pressed', String(playing));
    soundButton.querySelector('.sound-label').textContent = playing ? 'Sound on' : 'Sound off';
  }
  soundButton.addEventListener('click', async () => {
    if (!lake.paused) {
      lake.pause();
      return;
    }
    if (!lake.src) lake.src = 'assets/audio/lake.mp3';
    try {
      await lake.play();
    } catch (error) {
      if (error.name === 'AbortError') return;
      lake.pause();
      reflectPlayback();
      soundButton.querySelector('.sound-label').textContent = 'Retry sound';
    }
  });
  lake.addEventListener('playing', reflectPlayback);
  lake.addEventListener('pause', reflectPlayback);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) lake.pause();
  });
}
