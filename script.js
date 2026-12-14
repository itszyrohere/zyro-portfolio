
document.addEventListener("DOMContentLoaded", () => {

    // PURPLE CUSTOM CURSOR
    const cursor = document.querySelector(".custom-cursor");
    const glow = document.querySelector(".cursor-glow");

    if (!cursor || !glow) return;

    // Start hidden until mouse moves
    cursor.style.opacity = "0";
    glow.style.opacity = "0";

    document.addEventListener("mousemove", (e) => {
        const x = e.clientX;
        const y = e.clientY;

        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;

        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;

        cursor.style.opacity = "1";
        glow.style.opacity = "1";
    });

    // Hover effect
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

});
