/* ---------------------------------------
   INTERSECTION OBSERVER 
---------------------------------------- */

const observerOptions = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, observerSelf) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observerSelf.unobserve(entry.target); // prevent repeat
        }
    });
}, observerOptions);

// Observe fade-up animations
document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));


document.querySelectorAll(".feature .image img").forEach(img => observer.observe(img));


/* ---------------------------------------
   SMOOTH SCROLL (navbar links)
---------------------------------------- */

document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");

        if (targetId && targetId.length > 1) {
            e.preventDefault();
            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});


/* ---------------------------------------
   HERO IMAGE INITIAL ANIMATION
---------------------------------------- */

window.addEventListener("load", () => {
    const heroImg = document.querySelector(".hero-img");
    if (heroImg) {
        heroImg.classList.add("hero-loaded");
    }
});




/* ---------------------------------------
   GALLERY TRACK DRAG 
---------------------------------------- */

const galleryTrack = document.querySelector(".gallery-track");

if (galleryTrack) {
    let isDown = false;
    let startX;
    let scrollLeft;

    const startDrag = (x) => {
        isDown = true;
        galleryTrack.classList.add("dragging");
        startX = x - galleryTrack.offsetLeft;
        scrollLeft = galleryTrack.scrollLeft;
    };

    const moveDrag = (x) => {
        if (!isDown) return;
        const walk = (x - startX) * 1.3;
        galleryTrack.scrollLeft = scrollLeft - walk;
    };

    const stopDrag = () => {
        isDown = false;
        galleryTrack.classList.remove("dragging");
    };

    // Mouse events
    galleryTrack.addEventListener("mousedown", (e) => startDrag(e.pageX));
    galleryTrack.addEventListener("mousemove", (e) => moveDrag(e.pageX));
    galleryTrack.addEventListener("mouseup", stopDrag);
    galleryTrack.addEventListener("mouseleave", stopDrag);

    // Touch events
    galleryTrack.addEventListener("touchstart", (e) => startDrag(e.touches[0].pageX));
    galleryTrack.addEventListener("touchmove", (e) => moveDrag(e.touches[0].pageX));
    galleryTrack.addEventListener("touchend", stopDrag);
}


/* ---------------------------------------
   NAVBAR HIDE ON SCROLL
---------------------------------------- */

let lastScrollY = window.scrollY;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (!navbar) return;

    const currentY = window.scrollY;

    if (currentY > lastScrollY && currentY > 80) {
        navbar.style.transform = "translateY(-90px)"; // hide
    } else {
        navbar.style.transform = "translateY(0)"; // show
    }

    lastScrollY = currentY;
});
