document.addEventListener("DOMContentLoaded", () => {
    const containers = document.querySelectorAll(".carousel-container");

    containers.forEach(container => {
        const track = container.querySelector(".carousel-track");
        if (!track) return;

        let position = 0;

        const START_SPEED = 100;      // px/sec
        const STOP_AFTER = 60;       // seconds — carousel fully stops here
        const DECAY_POWER = 2;       // 1 = linear, 2 = quadratic ease-out, 3 = sharper

        let elapsed = 0;             // seconds of active animation
        let lastTime = performance.now();
        let paused = false;
        let stopped = false;

        function animate(currentTime) {
            const deltaTime = (currentTime - lastTime) / 1000;
            lastTime = currentTime;

            if (!paused && !stopped) {
                elapsed += deltaTime;

                // Progress from 0 → 1 over STOP_AFTER seconds
                const progress = Math.min(elapsed / STOP_AFTER, 1);

                // Velocity at this moment (quadratic decay to 0)
                const speed = START_SPEED * Math.pow(1 - progress, DECAY_POWER);

                position -= speed * deltaTime;
                track.style.transform = `translate3d(${position}px, 0, 0)`;

                if (progress >= 1) {
                    stopped = true;
                }
            }

            requestAnimationFrame(animate);
        }

        // Pause while hovering (does NOT consume the 60s budget)
        container.addEventListener("mouseenter", () => {
            paused = true;
        });

        container.addEventListener("mouseleave", () => {
            paused = false;
            lastTime = performance.now();
        });

        requestAnimationFrame(animate);
    });
});