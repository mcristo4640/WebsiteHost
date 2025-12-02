/* jQuery LastModified */
$("#lastModified").text(document.lastModified);

/* (javascript: smooth scroll for navigation) */
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

/* navbar fades slightly when scrolling */
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 60) {
        nav.style.background = "#0d0d0dcc";
    } else {
        nav.style.background = "var(--bg-alt)";
    }
});
