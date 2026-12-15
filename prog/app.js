const STORAGE_KEY = 'prog-study-progress-v1';
const checkboxes = [...document.querySelectorAll('input[type="checkbox"]')];
const toast = document.querySelector('#toast');
let toastTimer;

function readState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
  catch { return {}; }
}
const state = readState();
checkboxes.forEach((box, index) => {
  box.dataset.progressKey = box.id || `check-${index + 1}`;
  box.checked = Boolean(state[box.dataset.progressKey]);
  box.addEventListener('change', () => {
    state[box.dataset.progressKey] = box.checked;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateProgress();
  });
});

function updateProgress() {
  const done = checkboxes.filter(box => box.checked).length;
  const total = checkboxes.length;
  const percent = total ? Math.round(done / total * 100) : 0;
  document.querySelector('#progress-label').textContent = `${done} / ${total} kész`;
  document.querySelector('#side-progress').textContent = `${percent}%`;
  document.querySelector('#progress-fill').style.width = `${percent}%`;
  document.querySelector('#dialog-fill').style.width = `${percent}%`;
  document.querySelector('#dialog-summary').textContent = `${done} / ${total} feladat kész`;
}
updateProgress();

const progressDialog = document.querySelector('#progress-dialog');
document.querySelector('#progress-open').addEventListener('click', () => progressDialog.showModal());
document.querySelector('#dialog-close').addEventListener('click', () => progressDialog.close());
progressDialog.addEventListener('click', event => {
  if (event.target === progressDialog) progressDialog.close();
});
document.querySelector('#reset-progress').addEventListener('click', () => {
  checkboxes.forEach(box => { box.checked = false; state[box.dataset.progressKey] = false; });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateProgress();
  showToast('A haladásjelöléseket töröltük.');
});

const readerToggle = document.querySelector('#reader-toggle');
const readerSaved = localStorage.getItem('prog-reader-mode') === 'true';
function setReaderMode(enabled) {
  document.body.classList.toggle('reader-mode', enabled);
  readerToggle.setAttribute('aria-pressed', String(enabled));
  readerToggle.textContent = enabled ? 'Olvasó mód: be' : 'Olvasó mód';
  localStorage.setItem('prog-reader-mode', String(enabled));
}
setReaderMode(readerSaved);
readerToggle.addEventListener('click', () => setReaderMode(readerToggle.getAttribute('aria-pressed') !== 'true'));

const search = document.querySelector('#search');
const searchable = [...document.querySelectorAll('[data-searchable]')];
function filterContent() {
  const query = search.value.trim().toLocaleLowerCase('hu');
  searchable.forEach(section => {
    const lessons = [...section.querySelectorAll('.lesson')];
    lessons.forEach(lesson => lesson.hidden = Boolean(query) && !lesson.textContent.toLocaleLowerCase('hu').includes(query));
    const sectionMatches = section.textContent.toLocaleLowerCase('hu').includes(query);
    section.hidden = Boolean(query) && !sectionMatches;
    if (query && sectionMatches) lessons.forEach(lesson => {
      if (lesson.textContent.toLocaleLowerCase('hu').includes(query)) lesson.hidden = false;
    });
  });
}
search.addEventListener('input', filterContent);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault(); search.focus();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); search.focus();
  }
  if (event.key === 'Escape' && document.activeElement === search) {
    search.value = ''; filterContent(); search.blur();
  }
});

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(target.innerText);
      showToast('A kód a vágólapra került.');
    } catch {
      showToast('A másolás nem érhető el ebben a böngészőben.');
    }
  });
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

const mobileToggle = document.querySelector('.mobile-nav-toggle');
const mobileNav = document.querySelector('#mobile-nav');
mobileToggle.addEventListener('click', () => {
  const open = mobileToggle.getAttribute('aria-expanded') !== 'true';
  mobileToggle.setAttribute('aria-expanded', String(open));
  mobileNav.hidden = !open;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileToggle.setAttribute('aria-expanded', 'false');
  mobileNav.hidden = true;
}));
