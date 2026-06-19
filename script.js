const songs= [
  {
    title: "Saat Samundar Paar.",
    artist: "Lata mangeshkar",
    src: "music/song1.mp3",
    cover: "images/cover1.png",
  },
  {
    title: "Ek Ladki Ko Dekha To Aisa Laga",
    artist: "Kumar Sanu",
    src: "music/song2.mp3",
    cover: "images/cover2.png",
  },
  {
    title: "Sau Dard",
    artist: "Sonu Nigam",
    src: "music/song3.mp3",
    cover: "images/cover3.png",
  },
];
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const playlist = document.getElementById("playlist");

let currentSong = 0;
let playing = false;
function loadSong(index){
  audio.src = songs[index].src;
  title.innerHTML = songs[index].title;
  artist.innerHTML = songs[index].artist;
  cover.src = songs[index].cover;
  highlightSong();
}
loadSong(currentSong);
function playSong(){
  audio.play();
  playing = true;
  playBtn.innerHTML = '<i class="fas fa-pause"></i>';
}
function pauseSong(){
  audio.pause();
  playing = false;
  playBtn.innerHTML = '<i class="fas fa-play"></i>';
}
playBtn.onclick = () => {
  playing ? pauseSong() : playSong();
};
nextBtn.onclick = () =>{
  currentSong++;
  if (currentSong >= songs.length){
    currentSong = 0;
  }
  loadSong(currentSong);
  playSong();
};
prevBtn.onclick = () => {
  currentSong--;
  if (currentSong < 0){
    currentSong = songs.length - 1;
  }
  loadSong(currentSong);
  playSong();
};
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTime.innerHTML = format(audio.currentTime);
  duration.innerHTML = format(audio.duration);
});
progress.oninput = () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
};
volume.oninput = () => {
  audio.volume = volume.value;
};
function format(time){
  let min = Math.floor(time / 60) || 0;
  let sec = Math.floor(time % 60) || 0;
  if (sec < 10) sec = "0" + sec;
  return min + ":" + sec;
}
songs.forEach((song, index) => {
  let li = document.createElement("li");
  li.innerHTML = song.title + " - " + song.artist;
  li.onclick = () => {
    currentSong = index;
    loadSong(index);
    playSong();
  };
  playlist.appendChild(li);
});
function highlightSong(){
  let items = document.querySelectorAll("#playlist li");
  items.forEach((item) => item.classList.remove("active"));
  if (items[currentSong]) items[currentSong].classList.add("active");
}
audio.onended = () =>{
  currentSong++;
  if (currentSong >= songs.length){
    currentSong = 0;
  }
  loadSong(currentSong);
  playSong();
};