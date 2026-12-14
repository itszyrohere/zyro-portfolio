
const sections = document.querySelectorAll(
    ".section, .contact-section"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

console.log("ZYRO portfolio loaded successfully.");



// PURPLE CUSTOM MOUSE CURSOR

const cursor = document.querySelector(".custom-cursor");
const glow = document.querySelector(".cursor-glow");

if (cursor && glow) {
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach((element) => {
        element.addEventListener("mouseenter", () => {
            glow.style.width = "55px";
            glow.style.height = "55px";
        });

        element.addEventListener("mouseleave", () => {
            glow.style.width = "35px";
            glow.style.height = "35px";
        });
    });
}
