
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.play()
            .then(() => {
                musicButton.innerHTML = "♫ Pause our song";
            })
            .catch((error) => {
                console.error("Music could not play:", error);
                musicButton.innerHTML = "♫ Try playing again";
            });

    } else {

        music.pause();
        musicButton.innerHTML = "♫ Play our song";

    }

});
