const film = document.querySelector('.film-player video');
const playButton = document.querySelector('.film-play');

function showPlayer() {
  film.controls = true;
  playButton.hidden = true;
}

function showPosterControls() {
  film.controls = false;
  playButton.hidden = false;
}

playButton.addEventListener('click', async () => {
  try {
    await film.play();
    film.focus();
  } catch {
    showPlayer();
    film.focus();
  }
});

film.addEventListener('play', showPlayer);
film.addEventListener('error', showPlayer);
if (film.paused && !film.error) showPosterControls();
