/* --- MOBILNÍ MENU --- */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

// Otevření/zavření menu
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Zavření menu při kliknutí na odkaz
document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

/* --- LIGHTBOX GALERIE --- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");
const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = image.src;
        captionText.innerHTML = image.alt;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

/* --- FLIP CARDS (Otočné karty) --- */
const flipCards = document.querySelectorAll(".flip-card");

flipCards.forEach(card => {
    card.addEventListener("click", () => {
        // Toggle třídy 'is-flipped' otočí kartu
        card.classList.toggle("is-flipped");
    });
});

/* --- MAPA (Leaflet.js) --- */
// Inicializace mapy (střed: Říčany, Zoom: 9)
const map = L.map('map').setView([49.9929, 14.6606], 9);

// Podkladová vrstva
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Marker pro sídlo
L.marker([49.9929, 14.6606]).addTo(map)
    .bindPopup('<b>Jiří Štefl</b><br>Sídlo: Říčany')
    .openPopup();

// Kruh působnosti (40 km)
L.circle([49.9929, 14.6606], {
    color: '#e67e22',
    fillColor: '#e67e22',
    fillOpacity: 0.2,
    radius: 40000 
}).addTo(map);

// Fix pro vykreslení
setTimeout(() => { map.invalidateSize(); }, 100);