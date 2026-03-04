// Smooth scroll with offset based on screen size
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            // Determine offset: 240px (15rem) for desktop, 320px (20rem) for mobile
            const isMobile = window.innerWidth <= 768;
            const offset = isMobile ? 320 : 240;

            window.scrollTo({
                top: target.offsetTop - offset,
                behavior: "smooth"
            });
        }
    });
});
