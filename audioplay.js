const songs = [
            { title: 'Song 1', artist: 'Artist 1', src: 'music1.mp3' },
            { title: 'Song 2', artist: 'Artist 2', src: 'music2.mp3' },
            { title: 'Song 3', artist: 'Artist 3', src: 'music3.mp3' }
        ];
        let i = 0;
        const audio = document.getElementById('audio');
        const playBtn = document.getElementById('playBtn');
        const title = document.getElementById('title');
        const artist = document.getElementById('artist');
        const progress = document.getElementById('progress');
        const time = document.getElementById('time');
        const volume = document.getElementById('volume');

        function loadSong(index) {
            audio.src = songs[index].src;
            title.textContent = songs[index].title;
            artist.textContent = songs[index].artist;
        }

        function playPause() {
            if (audio.paused) {
                audio.play();
                playBtn.textContent = '⏸️';
            }
            else {
                audio.pause();
                playBtn.textContent = '▶️';
            }
        }

        function nextSong() {
            i = (i + 1) % songs.length;
            loadSong(i);
            audio.play();
            playBtn.textContent = '⏸️';
        }
        function prevSong() {
            i = (i - 1 + songs.length) % songs.length;
            loadSong(i);
            audio.play();
            playBtn.textContent = '⏸️';
        }

        // Update progress and time
        audio.addEventListener('timeupdate', () => {
            progress.max = audio.duration;
            progress.value = audio.currentTime;
            let cur = Math.floor(audio.currentTime / 60) + ":" + String(Math.floor(audio.currentTime % 60)).padStart(2, '0');
            let dur = isNaN(audio.duration) ? '0:00' : Math.floor(audio.duration / 60) + ":" + String(Math.floor(audio.duration % 60)).padStart(2, '0');
            time.textContent = `${cur} / ${dur}`;
        });
        progress.addEventListener('input', () => audio.currentTime = progress.value);
        volume.addEventListener('input', () => audio.volume = volume.value);
        audio.addEventListener('ended', nextSong);
        loadSong(i);