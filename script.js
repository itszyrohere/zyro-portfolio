
// ===================================
// ZYRO — WEBSITE JAVASCRIPT
// ===================================

// CUSTOM PURPLE MOUSE CURSOR

const cursor = document.querySelector(".custom-cursor");
const glow = document.querySelector(".cursor-glow");

if (cursor && glow) {
    // Show and move cursor
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });

    // Enlarge glow over clickable elements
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

// ===================================
// SMOOTH SCROLLING
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
