document.addEventListener("DOMContentLoaded", () => {
    // Scroll reveal animation
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                
                // If the reasons section is visible, add class to trigger list item animations
                if (entry.target.id === "reasons") {
                    const list = entry.target.querySelector(".reasons-list");
                    if (list) list.classList.add("visible");
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll(".fade-in").forEach(section => {
        observer.observe(section);
    });

    // Particle effect generation
    const particlesContainer = document.getElementById("particles");
    if (particlesContainer) {
        const particleCount = 40;

        for (let i = 0; i < particleCount; i++) {
            createParticle();
        }

        function createParticle() {
            const particle = document.createElement("div");
            particle.classList.add("particle");
            
            // Randomly make some particles text hearts/flowers instead of circles
            const types = ['circle', 'heart', 'flower', 'sparkle'];
            const type = types[Math.floor(Math.random() * types.length)];
            
            if (type === 'heart') {
                particle.classList.add("heart");
                particle.innerText = "❤️";
                particle.style.fontSize = `${Math.random() * 15 + 10}px`;
            } else if (type === 'flower') {
                particle.classList.add("heart");
                particle.innerText = "🌸";
                particle.style.fontSize = `${Math.random() * 15 + 10}px`;
            } else if (type === 'sparkle') {
                particle.classList.add("heart");
                particle.innerText = "✨";
                particle.style.fontSize = `${Math.random() * 15 + 10}px`;
            } else {
                const size = Math.random() * 12 + 4;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                const colors = ['rgba(255, 183, 178, 0.4)', 'rgba(230, 230, 250, 0.4)', 'rgba(248, 200, 220, 0.4)'];
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            }

            particle.style.left = `${Math.random() * 100}vw`;
            
            // Randomize animation duration and delay
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 15;
            
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `-${delay}s`;

            particlesContainer.appendChild(particle);
        }
    }
});
