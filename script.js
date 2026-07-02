const STREAM_URL = 'https://az13.yesstreaming.net:8050/radio.mp3';
const API_URL = 'https://az13.yesstreaming.net/api/nowplaying/223';

const audio = document.getElementById('audio');
const playButton = document.getElementById('playButton');
const playIcon = document.getElementById('playIcon');
const volume = document.getElementById('volume');
const titleEl = document.getElementById('trackTitle');
const artistEl = document.getElementById('trackArtist');
const artEl = document.getElementById('artwork');
const listenersEl = document.getElementById('listeners');
const statusText = document.getElementById('statusText');
const historyList = document.getElementById('historyList');
document.getElementById('year').textContent = new Date().getFullYear();

audio.volume = Number(volume.value);
volume.addEventListener('input', () => { audio.volume = Number(volume.value); });

playButton.addEventListener('click', async () => {
  try {
    if (audio.paused) {
      audio.src = STREAM_URL + '?t=' + Date.now();
      await audio.play();
      playIcon.textContent = '❚❚';
      playButton.setAttribute('aria-label', 'Pause UKG247 live stream');
    } else {
      audio.pause();
      playIcon.textContent = '▶';
      playButton.setAttribute('aria-label', 'Play UKG247 live stream');
    }
  } catch (err) {
    console.warn('Playback failed:', err);
    titleEl.textContent = 'Tap again to play';
  }
});

audio.addEventListener('pause', () => playIcon.textContent = '▶');
audio.addEventListener('playing', () => playIcon.textContent = '❚❚');

function cleanText(value, fallback = '') {
  return String(value || fallback).replace(/\s+/g, ' ').trim();
}

function renderTrack(data) {
  const song = data?.now_playing?.song || {};
  const title = cleanText(song.title, 'Live UK Garage');
  const artist = cleanText(song.artist, 'UKG247');
  titleEl.textContent = title;
  artistEl.textContent = artist;
  if (song.art) artEl.src = song.art;
  artEl.alt = `${artist} - ${title} artwork`;

  const current = data?.listeners?.current ?? data?.listeners?.total;
  listenersEl.textContent = Number.isFinite(current) ? `Listeners: ${current}` : 'Listeners: —';
  statusText.textContent = data?.is_online ? 'Live now' : 'Stream offline';
}

function renderHistory(data) {
  const history = Array.isArray(data?.song_history) ? data.song_history.slice(0, 6) : [];
  if (!history.length) {
    historyList.innerHTML = '<li>Recently played tracks will appear here once the stream history is available.</li>';
    return;
  }
  historyList.innerHTML = history.map(item => {
    const song = item.song || {};
    const title = cleanText(song.title, 'Unknown track');
    const artist = cleanText(song.artist, 'Unknown artist');
    const art = song.art || '/assets/og-image.svg';
    return `<li><img src="${art}" alt="" loading="lazy"><div><b>${title}</b><span>${artist}</span></div></li>`;
  }).join('');
}

async function updateNowPlaying() {
  try {
    const res = await fetch(API_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error(`API status ${res.status}`);
    const data = await res.json();
    renderTrack(data);
    renderHistory(data);
  } catch (err) {
    console.warn('Now playing unavailable:', err);
    statusText.textContent = 'Live stream';
    if (titleEl.textContent.includes('Loading')) {
      titleEl.textContent = 'Non-stop UK Garage';
      artistEl.textContent = 'UKG247';
      historyList.innerHTML = '<li>Live metadata is temporarily unavailable. The stream can still play.</li>';
    }
  }
}

updateNowPlaying();
setInterval(updateNowPlaying, 15000);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
