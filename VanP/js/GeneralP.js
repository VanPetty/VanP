//General Javascript stuff
//Photo stuff carasell, made adapatable for future use
document.querySelectorAll("[data-carousel]").forEach(carousel => {
    const photos = carousel.dataset.photos.s.split("|").map(p => p.trim());
    const descriptions = carousel.dataset.captions..split("|").map(p => p.trim());
    const slides = carousel.querySelectorAll(".slide");
    let current = 0;
    //Painting for the photo outline
    function paint(slide, i){
        const img = slide.querySelector("img");
        img.src = photos[i];
        img.alt = descriptions[i];
        slide.querySelector(".slide-cap").textContent = descriptions[i];
    }
    function show(){
        const n = photos.length; 
        slides.forEach((slide, k) => paint(slide, (current + k - 1 + n) % n));
    }

    //Foward click (right)
    carousel.querySelector("[data-next]").addEventListener("click", () =>{
        current = (current + 1)%photos.length;
        show();
    });
    //Back Click (left)
    carousel.querySelector("[data-prev]").addEventListener("click", () => {
        current = (current - 1 + photos.length)%photos.length;
        show();
    });
    show();
});