
// Jalankan fungsi saat halaman dimuat
window.onload = typeWriter;
document.addEventListener('DOMContentLoaded', () => {
    console.log("Website Siap!");
    typeWriter(); // Jalankan efek ngetik
});
// 1. Progress Bar Scroll
window.onscroll = function() { updateProgressBar() };

function updateProgressBar() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
}

// 2. Mouse Move Effect (Magnetic Cards)
const cards = document.querySelectorAll('.ekskul-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Menentukan titik tengah kartu
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Hitung rotasi berdasarkan posisi kursor
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
});