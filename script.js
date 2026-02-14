const envelope = document.querySelector('.envelope');
const heartSeal = document.querySelector('.heart-seal');
let timeoutId;

envelope.addEventListener('mouseover', () => {
    clearTimeout(timeoutId);
    heartSeal.style.opacity = 0;
});

envelope.addEventListener('mouseout', () => {
    timeoutId = setTimeout(() => {
        heartSeal.style.opacity = 1;
    }, 1500); 
});

heartSeal.style.transition = 'opacity 0.3s ease';

const audioPlaylist = [
    'Shye - Eclipse (Official Audio) [rnBtkAaX2dk].opus'
];

const audio = new Audio();
let isPlaying = false;


const volWrapper = document.createElement('div');
volWrapper.id = 'volume-controls';
volWrapper.innerHTML = '<button id="play-btn" style="padding:4px 8px">Play</button><button id="pause-btn" style="padding:4px 8px">Pause</button><label style="font-size:12px;margin-right:6px;margin-left:6px;">Vol</label><input id="volume-slider" type="range" min="0" max="100" value="100">';
Object.assign(volWrapper.style, {
    position: 'fixed',
    right: '16px',
    bottom: '16px',
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(255,255,255,0.85)',
    padding: '6px 8px',
    borderRadius: '8px',
    fontFamily: 'inherit'
});
document.body.appendChild(volWrapper);
const volSlider = document.getElementById('volume-slider');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');

function pickRandomIndex() { return Math.floor(Math.random() * audioPlaylist.length); }

function playRandomAudio() {
    if (!audioPlaylist.length) return;
    const idx = pickRandomIndex();
    audio.src = audioPlaylist[idx];
    audio.play().catch(err => console.log('Playback failed:', err));
    isPlaying = true;
}


audio.addEventListener('ended', () => {
    playRandomAudio();
});

volSlider.addEventListener('input', () => {
    const v = Number(volSlider.value);
    audio.volume = v / 100;
});


playBtn.addEventListener('click', () => {
    if (!audioPlaylist.length) {
        alert('No audio files configured. Edit script.js and add file paths.');
        return;
    }

    if (isPlaying) {

        audio.play().catch(err => console.log('Playback failed:', err));
    } else {

        playRandomAudio();
    }
});


pauseBtn.addEventListener('click', () => {
    audio.pause();
    isPlaying = false;
});


envelope.addEventListener('click', () => {
    if (!audioPlaylist.length) {
        alert('No audio files configured. Edit script.js and add file paths.');
        return;
    }

    if (!isPlaying) {
        playRandomAudio();
    }
});
