

const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
        }
    });
}, observerOptions);

// Observe fade-up elements
document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));

// Observe feature images (parallax lift)
document.querySelectorAll(".feature .image img").forEach(img => observer.observe(img));




document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");

        if (targetId.length > 1) {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 60,
                    behavior: "smooth"
                });
            }
        }
    });
});





window.addEventListener("load", () => {
    const heroImg = document.querySelector(".hero-img");
    if (heroImg) {
        heroImg.style.transform = "scale(1.03)";
    }
});



const galleryTrack = document.querySelector(".gallery-track");

if (galleryTrack) {
    let isDown = false;
    let startX;
    let scrollLeft;

    galleryTrack.addEventListener("mousedown", (e) => {
        isDown = true;
        galleryTrack.classList.add("dragging");
        startX = e.pageX - galleryTrack.offsetLeft;
        scrollLeft = galleryTrack.scrollLeft;
    });

    galleryTrack.addEventListener("mouseleave", () => {
        isDown = false;
        galleryTrack.classList.remove("dragging");
    });

    galleryTrack.addEventListener("mouseup", () => {
        isDown = false;
        galleryTrack.classList.remove("dragging");
    });

    galleryTrack.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - galleryTrack.offsetLeft;
        const walk = (x - startX) * 1.2; 
        galleryTrack.scrollLeft = scrollLeft - walk;
    });
}




let lastScrollY = window.scrollY;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > lastScrollY + 10) {
        navbar.style.transform = "translateY(-80px)";
    } else {
        navbar.style.transform = "translateY(0)";
    }

    lastScrollY = window.scrollY;
});
