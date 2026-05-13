const songs = [
    {
        title: "Vizhigalil Oru Vaanavil",
        artist: "Tamil Hits",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655931/Vizhigalil-Oru-Vaanavil_gqhmud.mp3",
        cover: "images/cover1.png"
    },
    {
        title: "Vandha Edam",
        artist: "Mass Tamilan",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655929/Vandha-Edam-MassTamilan.dev_serhdf.mp3",
        cover: "images/cover2.png"
    },
    {
        title: "Un Vizhigalil",
        artist: "Tamil Hits",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655929/Un_Vizhigalil_sdxfgi.mp3",
        cover: "images/cover1.png"
    },
    {
        title: "Marakkavillayae",
        artist: "Mass Tamilan",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655928/Marakkavillayae-MassTamilan.org_mxhsuo.mp3",
        cover: "images/cover2.png"
    },
    {
        title: "Maanja",
        artist: "Tamil Hits",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655928/Maanja_hkffvd.mp3",
        cover: "images/cover1.png"
    },
    {
        title: "Pattasa",
        artist: "Mass Tamilan",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655928/Pattasa-MassTamilan.dev_eoa2ol.mp3",
        cover: "images/cover2.png"
    },
    {
        title: "Aariro",
        artist: "Tamil Hits",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655927/Aariro_nmtok8.mp3",
        cover: "images/cover1.png"
    },
    {
        title: "Hayyoda",
        artist: "Mass Tamilan",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655926/Hayyoda-MassTamilan.dev_ptol4i.mp3",
        cover: "images/cover2.png"
    },
    {
        title: "Royapuram Peter",
        artist: "Tamil Hits",
        url: "https://res.cloudinary.com/dvuv3ni5b/video/upload/v1778655926/Royapuram-Peter_ypolge.mp3",
        cover: "images/cover1.png"
    }
];

let currentSongIndex = 0;
let isPlaying = false;
let audio = new Audio(songs[currentSongIndex].url);

// DOM Elements
const songListEl = document.getElementById('song-list');
const nowPlayingEl = document.getElementById('now-playing');
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-bar-container');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeBar = document.getElementById('volume-bar');
const volumeContainer = document.getElementById('volume-bar-container');
const volumeIcon = document.getElementById('volume-icon');

// Initialize
function init() {
    renderSongList();
    updateNowPlayingUI();
    
    // Set initial volume
    audio.volume = 0.5;
    volumeBar.style.width = '50%';
}

// Format time (seconds to mm:ss)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Render Song List
function renderSongList() {
    songListEl.innerHTML = '';
    
    songs.forEach((song, index) => {
        const isActive = index === currentSongIndex;
        
        const songRow = document.createElement('div');
        songRow.className = `song-row ${isActive ? 'active' : ''}`;
        
        let playIconHtml = '';
        if (isActive && isPlaying) {
            playIconHtml = '<i class="fas fa-pause song-play-icon" style="display: block; color: var(--accent);"></i>';
        } else {
            playIconHtml = '<i class="fas fa-play song-play-icon"></i>';
        }

        songRow.innerHTML = `
            <div class="song-index">
                <span class="song-index-num ${isActive && isPlaying ? 'hidden' : ''}" style="${isActive && isPlaying ? 'display: none;' : ''}">${isActive && isPlaying ? '' : index + 1}</span>
                ${playIconHtml}
            </div>
            <div class="song-info">
                <img src="${song.cover}" alt="${song.title}" class="song-img">
                <div class="song-details">
                    <span class="song-title">${song.title}</span>
                    <span class="song-artist">${song.artist}</span>
                </div>
            </div>
            <div class="song-duration">--:--</div>
        `;
        
        // Fetch duration
        const tempAudio = new Audio(song.url);
        tempAudio.addEventListener('loadedmetadata', () => {
            const durationEl = songRow.querySelector('.song-duration');
            if(durationEl) durationEl.textContent = formatTime(tempAudio.duration);
        });

        songRow.addEventListener('click', () => {
            if (currentSongIndex === index) {
                togglePlay();
            } else {
                loadSong(index);
                playSong();
            }
        });
        
        songListEl.appendChild(songRow);
    });
}

// Update Now Playing UI
function updateNowPlayingUI() {
    const song = songs[currentSongIndex];
    nowPlayingEl.innerHTML = `
        <img src="${song.cover}" alt="cover" class="np-img">
        <div class="np-info">
            <span class="np-title">${song.title}</span>
            <span class="np-artist">${song.artist}</span>
        </div>
        <button class="np-like"><i class="far fa-heart"></i></button>
    `;
    
    renderSongList(); // Re-render to update active state classes
}

// Load Song
function loadSong(index) {
    currentSongIndex = index;
    audio.src = songs[currentSongIndex].url;
    updateNowPlayingUI();
    
    // Reset progress
    progressBar.style.width = '0%';
    currentTimeEl.textContent = '0:00';
    totalTimeEl.textContent = '0:00';
}

// Play Song
function playSong() {
    isPlaying = true;
    playIcon.classList.remove('fa-play-circle');
    playIcon.classList.add('fa-pause-circle');
    audio.play();
    renderSongList(); // Update playing icon in list
}

// Pause Song
function pauseSong() {
    isPlaying = false;
    playIcon.classList.remove('fa-pause-circle');
    playIcon.classList.add('fa-play-circle');
    audio.pause();
    renderSongList(); // Update playing icon in list
}

// Toggle Play
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Next Song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

// Prev Song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Audio Time Update
audio.addEventListener('timeupdate', () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    if (!isNaN(progressPercent)) {
        progressBar.style.width = `${progressPercent}%`;
        currentTimeEl.textContent = formatTime(audio.currentTime);
    }
});

// Audio Metadata Loaded
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audio.duration);
});

// Audio Ended
audio.addEventListener('ended', nextSong);

// Seek Progress
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    
    if (!isNaN(duration)) {
        audio.currentTime = (clickX / width) * duration;
    }
});

// Volume Control
volumeContainer.addEventListener('click', (e) => {
    const rect = volumeContainer.getBoundingClientRect();
    // Calculate x relative to the volume container start
    const x = e.clientX - rect.left; 
    
    // The volume bar container starts after the icon (approx 20px offset)
    const iconOffset = 22; 
    
    if (x < iconOffset) {
        // Clicked on icon area
        if (audio.volume > 0) {
            audio.volume = 0;
            volumeBar.style.width = '0%';
            volumeIcon.className = 'fas fa-volume-mute';
        } else {
            audio.volume = 0.5;
            volumeBar.style.width = '50%';
            volumeIcon.className = 'fas fa-volume-up';
        }
        return;
    }
    
    const barWidth = volumeContainer.clientWidth - iconOffset;
    const clickXOnBar = x - iconOffset;
    let vol = Math.max(0, Math.min(1, clickXOnBar / barWidth));
    
    audio.volume = vol;
    volumeBar.style.width = `${vol * 100}%`;
    
    if (vol === 0) {
        volumeIcon.className = 'fas fa-volume-mute';
    } else if (vol < 0.5) {
        volumeIcon.className = 'fas fa-volume-down';
    } else {
        volumeIcon.className = 'fas fa-volume-up';
    }
});

init();
