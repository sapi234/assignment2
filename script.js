// List of songs, with the identities (name, source, and image covers)
const songs = [
  { name: "morning", src: "sound/morning.mp3", cover: "img/morning.png"},
  { name: "forest", src: "sound/forest.mp3", cover: "img/forest.png"},
  { name: "grass", src: "sound/grass.mp3", cover: "img/grass.png"},
  { name: "oak", src: "sound/oak.mp3", cover: "img/oak.png"},
];

// Reference to HTML to get elements in Javascript
const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const muteBtn = document.getElementById("mute");
const loopBtn = document.getElementById("loop");

const volumeSlider = document.getElementById("volume");
const progressBar = document.getElementById("progress-bar");

const song1 = document.getElementById("song1");
const song2 = document.getElementById("song2");
const song3 = document.getElementById("song3");
const song4 = document.getElementById("song4");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const timerBtn = document.getElementById("timerBtn");
const timerDisplay = document.getElementById("timer");
const resetBtn = document.getElementById("reset")

// These are the initial constant factors
let currentSong = 0; // The first song is song 0
let isPlaying = false; // To control the play of the music
let isLooping = false; // To control when the music is looped 
let isMuted = false; // To control when the music is muted or not
let previousVolume = 1; // To control the volume of the music

// Load the first song as the default when the website loads
loadSong(currentSong);

// Load song 1 and line up everything else with it when playing
function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  cover.src = song.cover;
  progressBar.value = 0;
  currentTime.textContent = "0:00";
  updateActiveSong();
}

// To show the duration of the song on the right side of the progress bar
audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
});

// To show the pause button when the song is playing 
function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.querySelector("img").src = "https://img.icons8.com/ios-glyphs/30/pause--v2.png";
}

// To show the play button when the song is paused
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.querySelector("img").src = "https://img.icons8.com/ios-glyphs/30/play--v2.png";
}

// The change between the muted icon and the audio icon when clicked on 
function updateVolumeIcon() {

  muteBtn.querySelector("img").src = isMuted
    ? "https://img.icons8.com/ios-glyphs/30/mute.png"
    : "https://img.icons8.com/ios-glyphs/30/high-volume--v2.png";

}

// Take turns for the songs as "active song"
function updateActiveSong() {
  song1.classList.remove("active-item");
  song2.classList.remove("active-item");
  song3.classList.remove("active-item");
  song4.classList.remove("active-item");

  if(currentSong === 0) {
    song1.classList.add("active-item");
  }

  else if(currentSong === 1) {
    song2.classList.add("active-item");
  }

  else if(currentSong === 2) {
    song3.classList.add("active-item");
  }

  else if(currentSong === 3) {
    song4.classList.add("active-item");
  }
}

// When the play button is clicked, the song pauses or plays depending on its state
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// Play previous song when the prev icon is clicked
document.getElementById("prev").addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  playSong();
});

// Play next song when the next icon is clicked
document.getElementById("next").addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  playSong();
});

// On the right panel, when the first song is clicked, it will only play the first song, and not the others
song1.addEventListener("click", () => {
  currentSong = 0;
  loadSong(currentSong);
  playSong();
});

// The second song is clicked, showing only the second song and no the others
song2.addEventListener("click", () => {
  currentSong = 1;
  loadSong(currentSong);
  playSong();
});

// The third song is clicked, showing only the third song and no the others
song3.addEventListener("click", () => {
  currentSong = 2;
  loadSong(currentSong);
  playSong();
});

// The fourth song is clicked, showing only the fourth song and no the others
song4.addEventListener("click", () => {
  currentSong = 3;
  loadSong(currentSong);
  playSong();
});

// When the mute button is clicked, the volume goes to 0, as well as the volume slider immediately goes to 0
muteBtn.addEventListener("click", () => {

  if(!isMuted) {
    previousVolume = volumeSlider.value;
    volumeSlider.value = 0;
    audio.volume = 0;
    isMuted = true;
  }

  // and when it's clicked again, the volume goes back to its previous state instead of 100 or 0
  else {
    volumeSlider.value = previousVolume;
    audio.volume = previousVolume;
    isMuted = false;
  }
  updateVolumeIcon(); 
});

// When the loop button is clicked, the song that's playing will be looped
loopBtn.addEventListener("click", () => {
  isLooping = !isLooping;
  audio.loop = isLooping;
  loopBtn.classList.toggle("active-loop");
});

// When the user manually slides the volume slider, the volume adjusts accordingly
volumeSlider.addEventListener("input", (e) => {
  const volume = Number(e.target.value);
  audio.volume = volume;

  if(volume > 0) {
    isMuted = false;
    previousVolume = volume;
  }

  else {
    isMuted = true;
  }

  updateVolumeIcon();
});

// Same as the progress bar, when the user manually clicks/ drags, it automatically updates accordingly
progressBar.addEventListener("input", (e) => {
  audio.currentTime = (audio.duration * e.target.value) / 100;
});

// The timestamp also shows on the left side of the progress bar
audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progressBar.value = percent || 0;
  currentTime.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
});

// When the audio ends, it either loops when the loop button is active, or plays the next song immediately
audio.addEventListener("ended", () => {

  if(isLooping) {
    audio.currentTime = 0;
    playSong();
  }

  else {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    playSong();
  }
});

// Display the time as mm:ss format
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${mins}:${secs}`;
}

// For the timer of 25 minutes
let timerRunning = false;
let sessionComplete = false;
let timeLeft = 25 * 60;

let timerInterval;

// Timer goes from 25 minutes to 0 minutes per 1 second
function updateTimerDisplay() {

  const mins = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, '0');

  const secs = (timeLeft % 60)
    .toString()
    .padStart(2, '0');

  timerDisplay.textContent = `${mins}:${secs}`;
}

// The function of the timer button
timerBtn.addEventListener('click', () => {

  if(sessionComplete) {
    timerBtn.textContent = 'Start Session'; // The name of the button is Start Session
    timerDisplay.textContent = "25:00"; // The timer is for 25 minutes
    timerRunning = false; // When it's not clicked on, the timer doesn't run
    sessionComplete = false; // and the session is not complete
  }
  
  else {

    if(!timerRunning) {
      timerRunning = true; // When the timer is running,
      timerBtn.textContent = 'Pause Session'; // the button turns into Pause Session so the user can pause the timer anytime they want
      timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(); // auto update of the timer

        if(timeLeft <= 0) { // When the timer hits 0,
          clearInterval(timerInterval); // the timer shows the time
          sessionComplete = true; // session is complete
          timerRunning = false; // timer stops running
          timerBtn.textContent = 'Session Complete'; // the button turns into Session Complete
          pauseSong(); // and the song pauses, I was thinking of an indicator for when the timer turns 0, and I thought maybe I could stop the music to let the users know they can take a break.
          timeLeft = 25 * 60; // and the timer goes back to 25 minutes on repeat

        }
      }, 1000);
    }
  
      else {
        timerRunning = false; // When timer is not running,
        clearInterval(timerInterval); // the time stops at the specific time the users pauses it,
        timerBtn.textContent = 'Resume Session'; // and the button shows Resume Session so users can resume the timer whenever they want.
      }
  }
});

// When the reset button is clicked,
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval); // the timer stops
  timerRunning = false; // timer is not running
  sessionComplete = false; // session is not complete
  timeLeft = 25 * 60; // timer goes back to 25 minutes

  updateTimerDisplay(); // update display
  
  timerBtn.textContent = "Start Session"; // reset the button to Start Session
});

// I did Javascript with the help of a friend and ChatGPT for any problems/ inquiries regarding the codes, as well as using the consoles to figure out what went wrong with the codes. 