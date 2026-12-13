/* Snowfall effect: creates a lightweight, fixed canvas behind the page content. */
(function () {
    "use strict";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    const flakes = [];
    let width = 0;
    let height = 0;

    canvas.setAttribute("aria-hidden", "true");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    document.body.appendChild(canvas);

    function resize() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * pixelRatio);
        canvas.height = Math.floor(height * pixelRatio);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const targetCount = Math.min(180, Math.max(45, Math.floor((width * height) / 9000)));
        while (flakes.length < targetCount) {
            flakes.push(createFlake(true));
        }
        if (flakes.length > targetCount) {
            flakes.length = targetCount;
        }
    }

    function createFlake(anywhere) {
        return {
            x: Math.random() * width,
            y: anywhere ? Math.random() * height : -10,
            radius: 1.2 + Math.random() * 2.8,
            speed: 0.45 + Math.random() * 1.25,
            drift: -0.35 + Math.random() * 0.7,
            alpha: 0.45 + Math.random() * 0.55
        };
    }

    function draw() {
        context.clearRect(0, 0, width, height);

        for (let index = 0; index < flakes.length; index += 1) {
            const flake = flakes[index];
            flake.y += flake.speed;
            flake.x += flake.drift;

            if (flake.y > height + 10 || flake.x < -10 || flake.x > width + 10) {
                flakes[index] = createFlake(false);
            } else {
                context.beginPath();
                context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                context.fillStyle = "rgba(255, 255, 255, " + flake.alpha + ")";
                context.fill();
            }
        }

        window.requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
})();
