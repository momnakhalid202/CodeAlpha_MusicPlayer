// 1. Gaano ki List - Data
const songs = [
  {
    title: "SoundHelix Song 1",
    artist: "T. Schürger",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "SoundHelix Song 2",
    artist: "T. Schürger",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "SoundHelix Song 3",
    artist: "T. Schürger",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

let currentIndex = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeEl = document.getElementById("volume");
const songListEl = document.getElementById("songList");

// 2. Gaana Load Karna
function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;
  updatePlaylist();
}

// 3. Play / Pause
function togglePlay() {
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = "▶";
    isPlaying = false;
  } else {
    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;
  }
}

// 4. Next / Previous
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
  playBtn.textContent = "⏸";
  isPlaying = true;
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  audio.play();
  playBtn.textContent = "⏸";
  isPlaying = true;
}

// 5. Time ko 0:00 format me badalna
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? "0" + sec : sec}`;
}

// 6. Progress Bar Update Hona
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

// 7. Progress Bar se Gaana Aage Peeche Karna
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// 8. Volume Control
volumeEl.addEventListener("input", () => {
  audio.volume = volumeEl.value / 100;
});

// 9. Playlist Banana
function updatePlaylist() {
  songListEl.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    if (index === currentIndex) li.classList.add("active");
    li.onclick = () => {
      currentIndex = index;
      loadSong(currentIndex);
      audio.play();
      playBtn.textContent = "⏸";
      isPlaying = true;
    };
    songListEl.appendChild(li);
  });
}

// 10. Autoplay - Gaana khatam ho to agla khud chal jaye
audio.addEventListener("ended", () => {
  if (document.getElementById("autoplay").checked) {
    nextSong();
  } else {
    playBtn.textContent = "▶";
    isPlaying = false;
  }
});

// Shuru me pehla gaana load karo
loadSong(currentIndex);