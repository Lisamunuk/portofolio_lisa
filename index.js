// ================================
// TOGGLE MENU MOBILE
// ================================
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

// ================================
// ANIMASI SKILL (BAR + PERSEN)
// ================================
const skillSection = document.querySelector('#skill');

const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            // ANIMASI PROGRESS BAR
            const bars = entry.target.querySelectorAll('.progress-bar');
            bars.forEach(bar => {
                bar.style.width = bar.getAttribute('data-width');
            });

            // ANIMASI ANGKA PERSEN
            const percents = entry.target.querySelectorAll('.percent');
            percents.forEach(el => {
                let target = parseInt(el.getAttribute('data-percent'));
                let count = 0;

                let interval = setInterval(() => {
                    if (count >= target) {
                        clearInterval(interval);
                    } else {
                        count++;
                        el.textContent = count + "%";
                    }
                }, 15); // makin kecil = makin cepat
            });

            // AGAR HANYA JALAN SEKALI
            obs.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

if (skillSection) {
    observer.observe(skillSection);
}

// ================================
// EFEK MOUSE BLOB (PARALLAX)
// ================================
document.addEventListener("mousemove", (e) => {
    const blobs = document.querySelectorAll(".blob");

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 0.02;

        const x = (window.innerWidth - mouseX * speed) / 100;
        const y = (window.innerHeight - mouseY * speed) / 100;

        blob.style.transform = `translate(${x}px, ${y}px)`;
    });
});