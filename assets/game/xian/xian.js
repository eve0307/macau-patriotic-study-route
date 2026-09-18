const audio = document.querySelector('#xian-audio');
const audioToggle = document.querySelector('#audio-toggle');
const audioLabel = document.querySelector('#audio-label');
const audioProgress = document.querySelector('#audio-progress');
const audioTime = document.querySelector('#audio-time');
const measures = [...document.querySelectorAll('.score-measure')];
const tokens = [...document.querySelectorAll('.draggable-note')];
const targets = [...document.querySelectorAll('.note-target')];
const feedback = document.querySelector('#drop-feedback');
const completion = document.querySelector('#score-complete');
let selectedToken = null;
let placedCount = 0;
let dragGhost = null;
let dragPoint = null;
let autoScrollFrame = null;

function formatTime(seconds) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}

function displayedDuration() {
  return Number.isFinite(audio.duration) ? Math.ceil(audio.duration) : 24;
}

function updatePlayback() {
  const duration = Number.isFinite(audio.duration) ? audio.duration : 15;
  const progress = duration ? (audio.currentTime / duration) * 100 : 0;
  audioProgress.style.width = `${progress}%`;
  audioTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(displayedDuration())}`;
  measures.forEach(measure => {
    const active = audio.currentTime >= Number(measure.dataset.start) && audio.currentTime < Number(measure.dataset.end);
    measure.classList.toggle('playing', active);
  });
  if (!audio.paused) requestAnimationFrame(updatePlayback);
}

async function toggleAudio() {
  if (audio.paused) {
    if (audio.ended) audio.currentTime = 0;
    await audio.play();
  } else {
    audio.pause();
  }
}

audioToggle.addEventListener('click', toggleAudio);
audio.addEventListener('loadedmetadata', () => {
  audioTime.textContent = `00:00 / ${formatTime(displayedDuration())}`;
});
audio.addEventListener('play', () => {
  audioToggle.classList.add('is-playing');
  audioLabel.textContent = '暫停音樂';
  audioToggle.querySelector('.play-icon').textContent = 'Ⅱ';
  requestAnimationFrame(updatePlayback);
});
audio.addEventListener('pause', () => {
  audioToggle.classList.remove('is-playing');
  audioLabel.textContent = audio.ended ? '再次播放' : '播放音樂';
  audioToggle.querySelector('.play-icon').textContent = '▶';
});
audio.addEventListener('ended', () => {
  measures.forEach(measure => measure.classList.remove('playing'));
  audioProgress.style.width = '100%';
  audioTime.textContent = `${formatTime(displayedDuration())} / ${formatTime(displayedDuration())}`;
});

function selectToken(token) {
  if (token.disabled) return;
  selectedToken = token;
  tokens.forEach(item => item.classList.toggle('selected', item === token));
  feedback.textContent = '已選取音符，請點選樂譜中的空位。';
}

function placeToken(token, target) {
  if (!token || token.disabled) return;
  if (target.dataset.accept !== token.dataset.note) {
    target.classList.add('wrong');
    feedback.textContent = '這個音符不屬於此處，再聽一次或試試另一個空位。';
    setTimeout(() => target.classList.remove('wrong'), 520);
    return;
  }

  target.classList.add('filled');
  target.innerHTML = '<span class="music-note placed"></span>';
  const numberBlank = target.closest('.score-measure').querySelector('.number-blank');
  if (numberBlank) {
    numberBlank.textContent = token.querySelector('b').textContent;
    numberBlank.classList.add('filled');
  }
  target.disabled = true;
  token.disabled = true;
  token.classList.remove('selected');
  selectedToken = null;
  placedCount += 1;
  feedback.textContent = placedCount === 1 ? '一個音符已歸位，還有一個。' : '兩個音符都已歸位。';
  if (placedCount === 2) finishScore();
}

function targetAtPoint(x, y) {
  return targets.find(target => {
    if (target.disabled) return false;
    const rect = target.closest('.score-measure').getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }) || null;
}

function updateDropArea(x, y) {
  const activeTarget = targetAtPoint(x, y);
  targets.forEach(target => {
    target.closest('.score-measure').classList.toggle('drop-ready', target === activeTarget);
  });
  return activeTarget;
}

function runAutoScroll() {
  if (!dragGhost || !dragPoint) return;
  const host = window.frameElement ? window.parent : window;
  const visibleY = window.frameElement ? dragPoint.parentY : dragPoint.y;
  if (visibleY < 105) host.scrollBy({top:-13,behavior:'instant'});
  if (visibleY > host.innerHeight - 105) host.scrollBy({top:13,behavior:'instant'});
  if (window.frameElement) {
    dragPoint.y = dragPoint.parentY - window.frameElement.getBoundingClientRect().top;
    dragGhost.style.top = `${dragPoint.y}px`;
  }
  updateDropArea(dragPoint.x, dragPoint.y);
  autoScrollFrame = requestAnimationFrame(runAutoScroll);
}

function clearDragState() {
  if (autoScrollFrame) cancelAnimationFrame(autoScrollFrame);
  autoScrollFrame = null;
  dragPoint = null;
  if (dragGhost) dragGhost.remove();
  dragGhost = null;
  measures.forEach(measure => measure.classList.remove('drop-ready'));
}

function finishScore() {
  completion.hidden = false;
  document.querySelector('.single-score-card').classList.add('completed');
  setTimeout(() => completion.scrollIntoView({ behavior: 'smooth', block: 'center' }), 260);
}

tokens.forEach(token => {
  token.addEventListener('click', () => selectToken(token));
  token.addEventListener('pointerdown', event => {
    if (token.disabled) return;
    selectToken(token);
    token.setPointerCapture(event.pointerId);
    dragGhost = token.cloneNode(true);
    dragGhost.classList.add('drag-ghost');
    dragGhost.style.left = `${event.clientX}px`;
    dragGhost.style.top = `${event.clientY}px`;
    document.body.appendChild(dragGhost);
    dragPoint = { x: event.clientX, y: event.clientY, parentY:event.clientY+(window.frameElement?.getBoundingClientRect().top||0) };
    autoScrollFrame = requestAnimationFrame(runAutoScroll);
  });
  token.addEventListener('pointermove', event => {
    if (!dragGhost) return;
    dragPoint = { x: event.clientX, y: event.clientY, parentY:event.clientY+(window.frameElement?.getBoundingClientRect().top||0) };
    dragGhost.style.left = `${event.clientX}px`;
    dragGhost.style.top = `${event.clientY}px`;
    updateDropArea(event.clientX, event.clientY);
  });
  token.addEventListener('pointerup', event => {
    if (!dragGhost) return;
    const hit = targetAtPoint(event.clientX, event.clientY);
    clearDragState();
    if (hit) placeToken(token, hit);
  });
  token.addEventListener('pointercancel', clearDragState);
});

targets.forEach(target => target.addEventListener('click', () => placeToken(selectedToken, target)));

document.querySelector('#replay-complete').addEventListener('click', async () => {
  audio.currentTime = 0;
  await audio.play();
});

document.querySelector('#reset-score').addEventListener('click', () => {
  audio.pause();
  audio.currentTime = 0;
  audioProgress.style.width = '0%';
  audioTime.textContent = `00:00 / ${formatTime(displayedDuration())}`;
  measures.forEach(measure => measure.classList.remove('playing'));
  targets.forEach(target => {
    target.disabled = false;
    target.classList.remove('filled', 'wrong');
    target.innerHTML = '';
    const numberBlank = target.closest('.score-measure').querySelector('.number-blank');
    if (numberBlank) {
      numberBlank.textContent = '＿';
      numberBlank.classList.remove('filled');
    }
  });
  tokens.forEach(token => {
    token.disabled = false;
    token.classList.remove('selected');
  });
  placedCount = 0;
  selectedToken = null;
  completion.hidden = true;
  document.querySelector('.single-score-card').classList.remove('completed');
  feedback.textContent = '還有兩個音符等待歸位。';
  document.querySelector('#interactive-score').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
