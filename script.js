// === EFEK HUJAN ===
const containerHujan = document.getElementById('hujanContainer');
for (let i = 0; i < 50; i++) {
    setInterval(() => {
        const tetes = document.createElement('div');
        tetes.classList.add('tetes-hujan');
        tetes.style.left = `${Math.random() * 100}%`;
        tetes.style.animationDelay = `${Math.random() * 2}s`;
        tetes.style.opacity = String(Math.random() * 0.5 + 0.2);
        containerHujan.appendChild(tetes);
        setTimeout(() => tetes.remove(), 1000);
    }, 200);
}

// === KONTROL MUSIK ===
const musik = document.getElementById('musikCinta');
const tombolMusik = document.getElementById('tombolMusik');
let musikMenyala = false;

tombolMusik.addEventListener('click', () => {
    if (musikMenyala) {
        musik.pause();
        tombolMusik.innerHTML = '<i class="fa fa-music"></i>';
    } else {
        musik.play().catch(() => console.log("Klik dulu ya biar musik nyala"));
        tombolMusik.innerHTML = '<i class="fa fa-volume-up"></i>';
    }
    musikMenyala = !musikMenyala;
});

// === AWAL: JAWAB SAYANG ===
function jawabIya() {
    const pesan = document.getElementById('pesanAwal');
    pesan.textContent = "Aku juga sayang banget sama kamuuu ❤️❤️ Yuk lanjut mainnya...";
    pesan.style.color = "#93C572";
    setTimeout(() => {
        document.getElementById('bagianAwal').classList.add('tersembunyi');
        document.getElementById('bagian1').classList.remove('tersembunyi');
    }, 1500);
}

// === 1. TEBAK KATA ===
function cekKata() {
    const jawab = document.getElementById('jawabanKata').value.trim().toLowerCase();
    const pesan = document.getElementById('pesanKata');
    if (jawab === 'ilham') {
        pesan.textContent = 'Bener bangettt! 😍 Emang cuma kamu doang kok';
        pesan.style.color = "#93C572";
        setTimeout(() => {
            document.getElementById('bagian1').classList.add('tersembunyi');
            document.getElementById('bagian2').classList.remove('tersembunyi');
        }, 1200);
    } else {
        pesan.textContent = 'Hah? Salah dongg... Siapa lagi coba? 🤭';
        pesan.style.color = "#F87171";
    }
}

// === 2. TEBAK TANGGAL ===
function cekTanggal() {
    const jawab = document.getElementById('jawabanTanggal').value.trim();
    const pesan = document.getElementById('pesanTanggal');
    if (jawab === '031123') { // SESUAI PERMINTAANMU: 1402
        pesan.textContent = 'Nah lho ingat banget! Pintarnyaa pacarku 😘';
        pesan.style.color = "#93C572";
        setTimeout(() => {
            document.getElementById('bagian2').classList.add('tersembunyi');
            document.getElementById('bagian3').classList.remove('tersembunyi');
        }, 1200);
    } else {
        pesan.textContent = 'Yahh salah dikit... Coba ingat-ingat lagi tanggal jadian kita 🤔';
        pesan.style.color = "#F87171";
    }
}

// === 3. BUKA GEMBOK ===
function bukaGembok() {
    const ikonGembok = document.getElementById('gembokIcon');
    const pesan = document.getElementById('pesanGembok');
    const kunci = document.getElementById('kunciIcon');
    ikonGembok.className = 'fa fa-unlock-alt';
    ikonGembok.style.color = "#93C572";
    kunci.style.opacity = "0.4";
    kunci.style.pointerEvents = "none";
    pesan.textContent = 'Terbuka sudah hatiku, cuma buat kamu seorang! 🔓❤️';
    setTimeout(() => {
        document.getElementById('bagian3').classList.add('tersembunyi');
        document.getElementById('bagian4').classList.remove('tersembunyi');
    }, 1800);
}

// === 4. PERSEN CINTA SAMPAI 100% ===
let nilaiCinta = 0;

function tambahCinta() {
    if (nilaiCinta < 100) {
        nilaiCinta += Math.floor(Math.random() * 20) + 10;
        if (nilaiCinta > 100) nilaiCinta = 100;
        document.getElementById('barCinta').style.width = nilaiCinta + '%';
        document.getElementById('persenTeks').textContent = nilaiCinta + '%';
        
        // Efek hati terbang
        const hati = document.createElement('span');
        hati.textContent = '❤️';
        hati.className = 'hati-terbang';
        hati.style.left = `${Math.random() * 80 + 10}%`;
        hati.style.bottom = '20%';
        document.body.appendChild(hati);
        setTimeout(() => hati.remove(), 3000);
    }
    if (nilaiCinta === 100) {
        const tombol = document.querySelector('#bagian4 .tombol-tetap');
        tombol.disabled = true;
        tombol.textContent = 'Cintaku Penuh Penuh! 🥰';
        tombol.style.background = '#16A34A';
        setTimeout(() => {
            document.getElementById('bagian4').classList.add('tersembunyi');
            document.getElementById('bagian5').classList.remove('tersembunyi');
        }, 1500);
    }
}

// === 5. PILIH HATI ===
function pilihHati(nomor) {
    const pesan = document.getElementById('pesanHati');
    const semuaHati = document.querySelectorAll('.pilihan-hati span');
    semuaHati.forEach(h => h.style.pointerEvents = 'none');
    
    pesan.innerHTML = `Wah kamu pilih hati nomor ${nomor} ya? <br> Jawabannya sama aja kok... semua hati ini isinya <span style="color:#BE123C; font-weight:bold">KAMU</span> semua! ❤️`;
    pesan.style.color = "#BE123C";
    
    setTimeout(() => {
        document.getElementById('bagian5').classList.add('tersembunyi');
        document.getElementById('bagian6').classList.remove('tersembunyi');
        // Musik nyala otomatis pas di akhir
        if (!musikMenyala) {
            musik.play();
            tombolMusik.innerHTML = '<i class="fa fa-volume-up"></i>';
            musikMenyala = true;
        }
    }, 2500);
}