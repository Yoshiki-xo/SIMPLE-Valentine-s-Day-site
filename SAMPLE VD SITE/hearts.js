function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    
    heart.style.position = "fixed";
    heart.style.top = "-20px";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = "24px";
    heart.style.zIndex = "99999";
    heart.style.pointerEvents = "none";
    heart.style.transition = "transform 5s linear, opacity 5s linear";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = "translateY(100vh)";
        heart.style.opacity = "0";
    }, 50);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);
