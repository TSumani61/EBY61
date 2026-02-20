document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // SYSTEM TIME UPDATER
    // =========================================================
    const sysTimeEl = document.getElementById('sys-time');

    function updateSystemTime() {
        if (!sysTimeEl) return;
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        sysTimeEl.textContent = `SYS.TIME: ${hours}:${minutes}:${seconds}`;
    }

    if (sysTimeEl) {
        updateSystemTime();
        setInterval(updateSystemTime, 1000);
    }

    // =========================================================
    // NAVBAR SCROLL STATE
    // =========================================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = window.scrollY;

    const handleScroll = () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.9)';
            navbar.style.borderBottom = '1px solid var(--accent)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.7)';
            navbar.style.borderBottom = '1px solid var(--border)';
        }

        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // =========================================================
    // SCRAMBLE TEXT EFFECT (ON LINKS)
    // =========================================================
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    const scrambleElements = document.querySelectorAll('.nav-links a');

    scrambleElements.forEach(el => {
        el.addEventListener('mouseover', event => {
            let iteration = 0;
            const originalText = event.target.dataset.text || event.target.innerText;

            clearInterval(event.target.scrambleInterval);

            event.target.scrambleInterval = setInterval(() => {
                event.target.innerText = originalText
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return letters[Math.floor(Math.random() * 42)];
                    })
                    .join("");

                if (iteration >= originalText.length) {
                    clearInterval(event.target.scrambleInterval);
                }

                iteration += 1 / 3;
            }, 30);
        });
    });

    // =========================================================
    // SERVICE BLOCK HOVER 3D EFFECT
    // =========================================================
    const blocks = document.querySelectorAll('.service-block');
    blocks.forEach(block => {
        block.addEventListener('mousemove', (e) => {
            const rect = block.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (centerY - y) / 40;
            const rotateY = (x - centerX) / 40;

            block.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        block.addEventListener('mouseleave', () => {
            block.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
        });
    });

    // =========================================================
    // MOBILE MENU TOGGLE (FUTURE PROOFING)
    // =========================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active'); // For future hamburger animation
        });
    }

});
