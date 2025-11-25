const form = document.getElementById('animeForm');
  const errorMsg = document.getElementById('errorMsg');
  const thankYouMsg = document.getElementById('thankYouMsg');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    errorMsg.textContent = '';
    thankYouMsg.textContent = '';
    const anime = form.anime.value.trim();
    const episode = form.episode.value.trim();
    const season = form.season.value.trim();
    const genre = form.genre.value.trim();
    const studio = form.studio.value.trim();
     if (!anime || !episode || !season || !genre || !studio) {
      errorMsg.textContent = 'Mohon isi semua field dengan benar.';
      return;
    }
    if (isNaN(episode) || isNaN(season) || episode <= 0 || season <= 0) {
      errorMsg.textContent = 'Episode dan Season harus berupa angka positif.';
      return;
    }
    thankYouMsg.textContent = `Terima kasih telah memberikan rekomendasi anime "${anime}". Kami akan meninjau rekomendasi Anda!`;
    form.reset();
  });