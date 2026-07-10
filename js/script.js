let currentPage = 1;
const totalPages = 41;
// Precargar todas las imágenes
const preloadedImages = [];
const progressBar = document.getElementById("progressBar");

const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
for (let i = 1; i <= totalPages; i++) {
    const img = new Image();
    img.src = `assets/${i}.png`;
    preloadedImages.push(img);
}

const welcome = document.getElementById("welcome");
const viewer = document.getElementById("viewer");
const image = document.getElementById("pageImage");
const startButton = document.getElementById("startButton");
const pageCounter = document.getElementById("pageCounter");
const bgMusic = document.getElementById("bgMusic");
const musicTitle = document.getElementById("musicTitle");
const musicArtist = document.getElementById("musicArtist");
const musicInfo = document.getElementById("musicInfo");
const openLetter = document.getElementById("openLetter");
const letterOverlay = document.getElementById("letterOverlay");
const letterText = document.getElementById("letterText");

const musicPages = {
    
    4: "Coincidir.mp3",
    6: "MeEquivocariaOtraVez.mp3",
    7: "MeEquivocariaOtraVez.mp3",
    9: "AfueraDelPlaneta.mp3",
    11: "Sonandote.mp3",
    13: "AquiEstasTu.mp3",
    15: "Emociones.mp3",
    17: "ComoPanas.mp3",
    19: "QueSeMueran.mp3",
    21: "X20X.mp3",
    23: "QuererQuerernos.mp3",
    25: "Amista.mp3",
    27: "LaMujerQueBotaFuego.mp3",
    29: "AmorDelBueno.mp3",
    31: "UnIdiota.mp3",
    33: "ElVerdaderoAmorPerdona.mp3",
    35: "Photograph.mp3",
    37: "LaTormentaDeArena.mp3",
    39: "TeJuroQueTeAmo.mp3",
    41: "LaBoda.mp3"
};

const songsInfo = {
    4:  { title: "Coincidir", artist: "Macaco" },
    6:  { title: "Me Equivocaría Otra Vez", artist: "Fito & Fitipaldis" },
    7:  { title: "Me Equivocaría Otra Vez", artist: "Fito & Fitipaldis" },
    9:  { title: "Afuera del Planeta", artist: "Manuel Medrano" },
    11: { title: "Soñándote", artist: "Afaz Natural" },
    13: { title: "Aquí Estás Tú", artist: "Darkiel" },
    15: { title: "Emociones", artist: "Hades66" },
    17: { title: "Como Panas", artist: "Bryant Myers" },
    19: { title: "Que Se Mueran", artist: "Romeo Santos" },
    21: { title: "X20X", artist: "Feid" },
    23: { title: "Querer Querernos", artist: "Canserbero" },
    25: { title: "Amista", artist: "Blessd, Ovy On The Drums" },
    27: { title: "La Mujer Que Bota Fuego", artist: "Manuel Medrano" },
    29: { title: "Amor del Bueno", artist: "Reyli Barba" },
    31: { title: "Un Idiota", artist: "Joan Sebastian" },
    33: { title: "El Verdadero Amor Perdona", artist: "Maná" },
    35: { title: "Photograph", artist: "Ed Sheeran" },
    37: { title: "La Tormenta de Arena", artist: "Dorian" },
    39: { title: "Te Juro Que Te Amo", artist: "Los Terrícolas" },
    41: { title: "La Boda", artist: "Cosculluela" }
};
let currentSong = "";


function showPage() {
  
    image.style.opacity = 0;
image.style.transform = "scale(0.97)";

    setTimeout(() => {
        image.src = `assets/${currentPage}.png`;
        pageCounter.textContent = `${currentPage} / ${totalPages}`;

        progressBar.style.width = `${(currentPage / totalPages) * 100}%`;
        // Mostrar u ocultar botones según la página
prevButton.style.display = currentPage === 1 ? "none" : "block";
nextButton.style.display = currentPage === totalPages ? "none" : "block";
      image.onload = () => {
    image.style.opacity = 1;
    image.style.transform = "scale(1)";

    updateMusic();
};
if(currentPage === 41){
    openLetter.classList.remove("hidden");
}else{
    openLetter.classList.add("hidden");
}
    }, 200);
}

function updateMusic() {

    const song = musicPages[currentPage];

    if (!song) return;

    if (song === currentSong) return;

    currentSong = song;
const info = songsInfo[currentPage];
if (info) {

    musicTitle.textContent = info.title;
    musicArtist.textContent = info.artist;

    musicInfo.classList.add("show");

    clearTimeout(window.musicTimeout);

    window.musicTimeout = setTimeout(() => {
        musicInfo.classList.remove("show");
    }, 4000);

}

    fadeMusic(song);

}
function fadeMusic(song) {

    // Si aún no hay música
    if (!bgMusic.src || bgMusic.paused) {

        bgMusic.src = `music/${song}`;
        bgMusic.volume = 0;

        bgMusic.play();

        let fadeIn = setInterval(() => {

            if (bgMusic.volume < 0.6) {
                bgMusic.volume += 0.05;
            } else {
                clearInterval(fadeIn);
            }

        }, 100);

        return;
    }

    // Fade Out

    let fadeOut = setInterval(() => {

        if (bgMusic.volume > 0.05) {

            bgMusic.volume -= 0.05;

        } else {

            clearInterval(fadeOut);

            bgMusic.pause();

            bgMusic.src = `music/${song}`;

            bgMusic.load();

            bgMusic.volume = 0;

            bgMusic.play();

            let fadeIn = setInterval(() => {

                if (bgMusic.volume < 0.6) {

                    bgMusic.volume += 0.05;

                } else {

                    clearInterval(fadeIn);

                }

            }, 100);

        }

    }, 100);

}
function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage();
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage();
    }
}

startButton.addEventListener("click", () => {
    welcome.style.display = "none";
    viewer.classList.remove("hidden");
    showPage();
});

// Un solo evento
image.addEventListener("click", nextPage);
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {
        nextPage();
    }

    if (event.key === "ArrowLeft") {
        previousPage();
    }

});
let touchStartX = 0;
let touchEndX = 0;

viewer.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

viewer.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;

    if (touchStartX - touchEndX > 50) {
        nextPage(); // Deslizar a la izquierda
    }

    if (touchEndX - touchStartX > 50) {
        previousPage(); // Deslizar a la derecha
    }
});
prevButton.addEventListener("click", previousPage);
nextButton.addEventListener("click", nextPage);
openLetter.addEventListener("click", () => {

    letterOverlay.classList.remove("hidden");

    startLetter();

});
const fullLetter = `

Mi Amor,

Si llegaste hasta aquí...

significa que recorriste cada uno de nuestros recuerdos conmigo.

Cada fotografía representa un momento que jamás quiero olvidar.

Gracias por enseñarme que el amor puede sentirse como un cuento.

Gracias por cada sonrisa.

Por cada abrazo.

Por cada locura.

Por elegirme todos los días.

No importa cuánto pase el tiempo...

siempre volvería a elegirte.

Eres el amor de mi vida.

Y deseo que esta sea solamente la primera historia de muchas.

Este hombre Te Ama de una manera indescriptible.

Muchas gracias por todo Mi Vida.

💗

`;
function startLetter(){

    letterText.textContent = "";

    let i = 0;

    const timer = setInterval(()=>{

        letterText.textContent += fullLetter.charAt(i);

        i++;

        if(i >= fullLetter.length){



    clearInterval(timer);

    startLilies();

setTimeout(() => {

    document
        .getElementById("finalMessage")
        .classList.add("show");

}, 1000);

}

    },40);

}

function startLilies() {

    const lilies = [
        "assets/flowers/lily1.png",
        "assets/flowers/lily2.png",
        "assets/flowers/lily3.png"
    ];

    setInterval(() => {

        const lily = document.createElement("img");

        lily.src = lilies[Math.floor(Math.random() * lilies.length)];

        lily.style.position = "fixed";
        lily.style.left = Math.random() * window.innerWidth + "px";
        lily.style.top = "-80px";

        const size = 30 + Math.random() * 40;

        lily.style.width = size + "px";

        lily.style.pointerEvents = "none";
        lily.style.zIndex = "999999";

        document.body.appendChild(lily);

        let y = -80;
        let rotation = Math.random() * 360;
        let x = parseFloat(lily.style.left);

        const speed = 1.5 + Math.random() * 2;
        const drift = (Math.random() - 0.5) * 0.6;

        const fall = setInterval(() => {

            y += speed;
            x += drift;
            rotation += 0.5;

            lily.style.top = y + "px";
            lily.style.left = x + "px";
            lily.style.transform = `rotate(${rotation}deg)`;

            if (y > window.innerHeight + 100) {

                clearInterval(fall);

                lily.remove();

            }

        }, 16);

    }, 450);

}