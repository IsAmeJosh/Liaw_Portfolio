const lightbox = document.getElementById("lightbox");
const bigImage = lightbox.querySelector("img");

document.querySelectorAll("figure img").forEach(img => {
img.addEventListener("click", () => {
    bigImage.src = img.src;
    bigImage.alt = img.alt;
    lightbox.hidden = false;
});
});

lightbox.addEventListener("click", () => (lightbox.hidden = true));
// Pressing Esc also closes it
document.addEventListener("keydown", e => {
if (e.key === "Escape") lightbox.hidden = true;
});

const links = document.querySelectorAll(".sidebar a");
const sections = document.querySelectorAll("section");

function highlight() {
let current = sections[0].id;
sections.forEach(s => {
    if (s.getBoundingClientRect().top <= 150) current = s.id;
});
links.forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}

window.addEventListener("scroll", highlight);
highlight();