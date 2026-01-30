document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.createElement("div");
    cursor.classList.add("cursor");
    // Ensure it's positioned correctly for transforms
    cursor.style.position = 'absolute';
    cursor.style.top = '0';
    cursor.style.left = '0';
    cursor.style.pointerEvents = 'none';
    document.body.appendChild(cursor);

    document.addEventListener("mousemove", (e) => {
        // Using transform for better performance (only composite layer)
        // Adjusting by -7.5px to center the 15px cursor
        cursor.style.transform = `translate3d(${e.pageX - 7.5}px, ${e.pageY - 7.5}px, 0)`;
    });
});
