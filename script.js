// =========================================================
// SCRIPT.JS — INTERAKTIVITAS KEBUN BINATANG SURABAYA
// =========================================================

// 1. DATA KOLEKSI SATWA
const daftarSatwa = [
    {
        nama: "Beruk Sumatera",
        latin: "Macaca nemestrina",
        kategori: "Mamalia",
        status: "Rentan (Vulnerable)",
        gambar: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=800&q=80",
        deskripsi: "Primata cerdas asli Asia Tenggara yang hidup berkelompok di hutan hujan tropis dan memiliki peran penting dalam penyebaran biji tumbuhan hutan."
    },
    {
        nama: "Komodo",
        latin: "Varanus komodoensis",
        kategori: "Reptil",
        status: "Dilindungi / Terancam",
        gambar: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
        deskripsi: "Spesies kadal terbesar di dunia yang merupakan satwa endemik Indonesia. Kebun Binatang Surabaya menjadi salah satu pusat penangkaran komodo tersukses."
    },
    {
        nama: "Harimau Sumatera",
        latin: "Panthera tigris sumatrae",
        kategori: "Mamalia",
        status: "Kritis (Critically Endangered)",
        gambar: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80",
        deskripsi: "Subspesies harimau terkecil yang masih bertahan hidup di Indonesia dan menjadi ikon penting program konservasi satwa langka di KBS."
    },
    {
        nama: "Pelikan Australia",
        latin: "Pelecanus conspicillatus",
        kategori: "Aves",
        status: "Konservasi Terpantau",
        gambar: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80",
        deskripsi: "Burung air berukuran besar yang dikenal dengan kantung paruhnya yang khas untuk menangkap ikan di area danau dan lahan basah."
    }
];

// 2. RENDER KARTU SATWA & FILTER KATEGORI
function renderSatwa(filter = 'all') {
    const grid = document.getElementById('satwaGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = filter === 'all' ? daftarSatwa : daftarSatwa.filter(s => s.kategori === filter);

    filtered.forEach((satwa) => {
        const originalIndex = daftarSatwa.indexOf(satwa);
        const card = document.createElement('div');
        card.className = "satwa-card bg-kbsSurface rounded-2xl overflow-hidden border border-gray-200 hover:shadow-md flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="relative h-48 overflow-hidden">
                    <img src="${satwa.gambar}" alt="${satwa.nama}" class="w-full h-full object-cover hover:scale-105 transition duration-300">
                    <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-kbsPrimary text-xs font-bold px-2.5 py-1 rounded-md">
                        ${satwa.kategori}
                    </span>
                </div>
                <div class="p-5">
                    <h3 class="font-heading font-bold text-lg text-kbsInk leading-snug">${satwa.nama}</h3>
                    <p class="text-xs italic text-kbsAccent font-medium mt-0.5 break-words">${satwa.latin}</p>
                    <p class="text-xs text-kbsSlate mt-2.5 line-clamp-2 leading-relaxed">${satwa.deskripsi}</p>
                </div>
            </div>
            <div class="px-5 pb-5">
                <button onclick="bukaModalSatwa(${originalIndex})" class="text-xs font-heading font-bold text-kbsPrimary hover:text-kbsAccent inline-flex items-center gap-1 transition cursor-pointer">
                    Lihat Detail Satwa →
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterSatwa(kategori, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-kbsPrimary', 'text-white');
        b.classList.add('bg-kbsSurface', 'text-kbsSlate');
    });
    btn.classList.remove('bg-kbsSurface', 'text-kbsSlate');
    btn.classList.add('bg-kbsPrimary', 'text-white');
    renderSatwa(kategori);
}

// 3. MODAL DETAIL SATWA
function bukaModalSatwa(index) {
    const s = daftarSatwa[index];
    document.getElementById('modalImg').src = s.gambar;
    document.getElementById('modalStatus').innerText = s.status;
    document.getElementById('modalNama').innerText = s.nama;
    document.getElementById('modalLatin').innerText = s.latin;
    document.getElementById('modalDesc').innerText = s.deskripsi;
    document.getElementById('satwaModal').classList.remove('hidden');
}

function tutupModalSatwa() {
    document.getElementById('satwaModal').classList.add('hidden');
}

// Tutup modal jika klik area gelap di luar kotak modal
document.getElementById('satwaModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'satwaModal') {
        tutupModalSatwa();
    }
});

// 4. NAVIGASI AKTIF (KLIK, MOBILE MENU & SCROLLSPY)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

function setActiveNav(targetId) {
    // Update menu Desktop
    navLinks.forEach(link => {
        if (link.dataset.target === targetId) {
            link.classList.add('border-kbsPrimary', 'text-kbsPrimary', 'font-semibold');
            link.classList.remove('border-transparent', 'text-kbsSlate', 'font-medium');
        } else {
            link.classList.remove('border-kbsPrimary', 'text-kbsPrimary', 'font-semibold');
            link.classList.add('border-transparent', 'text-kbsSlate', 'font-medium');
        }
    });

    // Update menu Mobile
    mobileNavLinks.forEach(link => {
        if (link.dataset.target === targetId) {
            link.classList.add('bg-kbsSurface', 'text-kbsPrimary', 'font-semibold');
            link.classList.remove('text-kbsSlate', 'font-medium');
        } else {
            link.classList.remove('bg-kbsSurface', 'text-kbsPrimary', 'font-semibold');
            link.classList.add('text-kbsSlate', 'font-medium');
        }
    });
}

// Toggle buka/tutup menu mobile
mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Klik tombol navigasi desktop
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        setActiveNav(link.dataset.target);
    });
});

// Klik tombol navigasi mobile
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        setActiveNav(link.dataset.target);
        mobileMenu.classList.add('hidden');
    });
});

// Otomatis ubah menu aktif saat halaman di-scroll
window.addEventListener('scroll', () => {
    let currentSection = 'beranda';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });
    setActiveNav(currentSection);
});

// 5. SIMULASI PENGIRIMAN FORM RESERVASI
document.getElementById('formReservasi')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    feedback.classList.remove('hidden');
    this.reset();
    setTimeout(() => {
        feedback.classList.add('hidden');
    }, 6000);
});

// Jalankan render awal saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    renderSatwa();
});
