const cards = [...document.querySelectorAll(".gallery-card")];
const filterButtons = [...document.querySelectorAll(".filter")];
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const caption = document.getElementById("lightboxCaption");
let visibleCards = cards;
let currentIndex = 0;

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.category;
    cards.forEach(card => card.classList.toggle("hide", category !== "all" && card.dataset.category !== category));
    visibleCards = cards.filter(card => !card.classList.contains("hide"));
  });
});

function openLightbox(index) {
  currentIndex = index;
  const card = visibleCards[currentIndex];
  const image = card.querySelector("img");
  const title = card.querySelector("h2").textContent;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  caption.textContent = title;
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
}
function changeImage(direction) {
  currentIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
  openLightbox(currentIndex);
}
cards.forEach(card => card.addEventListener("click", () => {
  visibleCards = cards.filter(item => !item.classList.contains("hide"));
  openLightbox(visibleCards.indexOf(card));
}));
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("prevImage").addEventListener("click", () => changeImage(-1));
document.getElementById("nextImage").addEventListener("click", () => changeImage(1));
lightbox.addEventListener("click", event => { if(event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if(!lightbox.classList.contains("show")) return;
  if(event.key === "Escape") closeLightbox();
  if(event.key === "ArrowRight") changeImage(1);
  if(event.key === "ArrowLeft") changeImage(-1);
});
function closeLightbox(){
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden","true");
}
