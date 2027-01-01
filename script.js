
const songs = [
  {
    title: "Dreams",
    artist: "VYBE Sounds",
    genre: "Chill",
    icon: "☁",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Midnight",
    artist: "VYBE Sounds",
    genre: "Electronic",
    icon: "◐",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Ethereal",
    artist: "VYBE Sounds",
    genre: "Ambient",
    icon: "✧",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "Horizon",
    artist: "VYBE Sounds",
    genre: "Chill",
    icon: "◒",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];

const audio = document.getElementById("audio");
let current = 0;
let favorites = [];
let activeFilter = "All";

const songList = document.getElementById("songList");

function renderSongs() {
  const query = document.getElementById("searchInput").value.toLowerCase();

  songList.innerHTML = "";

  const filtered = songs.map((song, index) => ({...song, index}))
    .filter(song =>
      (activeFilter === "All" || song.genre === activeFilter) &&
      (song.title.toLowerCase().includes(query) ||
       song.artist.toLowerCase().includes(query))
    );

  filtered.forEach(song => {
    const item = document.createElement("div");
    item.className = "song";

    const art = document.createElement("div");
    art.className = "art";
    art.textContent = song.icon;

    const info = document.createElement("div");
    info.className = "song-info";

    const title = document.createElement("h4");
    title.textContent = song.title;

    const artist = document.createElement("p");
    artist.textContent = song.artist;

    info.append(title, artist);

    const button = document.createElement("button");
    button.textContent = favorites.includes(song.index) ? "♥" : "♡";
    button.addEventListener("click", e => {
      e.stopPropagation();
      toggleFavorite(song.index);
    });

    item.append(art, info, button);
    item.addEventListener("click", () => playSong(song.index));
    songList.appendChild(item);
  });
}

function playSong(index) {
  current = index;
  const song = songs[current];

  audio.src = song.url;
  document.getElementById("playerTitle").textContent = song.title;
  document.getElementById("playerArtist").textContent = song.artist;
  document.getElementById("miniArt").textContent = song.icon;

  audio.play().then(() => {
    document.getElementById("playBtn").textContent = "Ⅱ";
  }).catch(() => {
    document.getElementById("playBtn").textContent = "▶";
  });
}

function toggleFavorite(index) {
  favorites = favorites.includes(index)
    ? favorites.filter(i => i !== index)
    : [...favorites, index];

  document.getElementById("likeBtn").textContent =
    favorites.includes(current) ? "♥" : "♡";

  renderSongs();
}

document.getElementById("playBtn").onclick = () => {
  if (!audio.src) {
    playSong(0);
    return;
  }

  if (audio.paused) {
    audio.play();
    document.getElementById("playBtn").textContent = "Ⅱ";
  } else {
    audio.pause();
    document.getElementById("playBtn").textContent = "▶";
  }
};

document.getElementById("nextBtn").onclick = () => {
  playSong((current + 1) % songs.length);
};

document.getElementById("prevBtn").onclick = () => {
  playSong((current - 1 + songs.length) % songs.length);
};

document.getElementById("likeBtn").onclick = () => {
  toggleFavorite(current);
};

document.getElementById("searchInput").oninput = renderSongs;

document.querySelectorAll(".chip").forEach(button => {
  button.onclick = () => {
    document.querySelector(".chip.active").classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderSongs();
  };
});

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return Math.floor(seconds / 60) + ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0");
}

audio.ontimeupdate = () => {
  const progress = document.getElementById("progress");
  progress.value = audio.duration
    ? (audio.currentTime / audio.duration) * 100 : 0;

  document.getElementById("currentTime").textContent =
    formatTime(audio.currentTime);

  document.getElementById("duration").textContent =
    formatTime(audio.duration);
};

document.getElementById("progress").oninput = e => {
  if (audio.duration) {
    audio.currentTime = (e.target.value / 100) * audio.duration;
  }
};

audio.onended = () => {
  playSong((current + 1) % songs.length);
};

renderSongs();if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}
