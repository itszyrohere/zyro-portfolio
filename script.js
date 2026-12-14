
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
