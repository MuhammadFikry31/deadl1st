# deadl1st OPS

**deadl1st OPS** adalah game arcade *run and gun* berbasis HTML, CSS, JavaScript, dan Canvas API. Pemain harus melewati sepuluh stage, mengalahkan pasukan musuh, menghindari tembakan, menggunakan item healing, mengumpulkan senjata, dan mengalahkan boss di stage terakhir.

Game ini dibuat dan dikembangkan oleh **Muhammad Fikry Auladi Insani**.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Cara Bermain](#cara-bermain)
- [Kontrol](#kontrol)
- [Sistem Permainan](#sistem-permainan)
- [Struktur Project](#struktur-project)
- [Penjelasan Kode](#penjelasan-kode)
- [Cara Menjalankan](#cara-menjalankan)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)

---

## Fitur Utama

- Sepuluh stage dengan tema arena yang berbeda.
- Pemilihan level awal dari Level 1 sampai Level 10.
- Tiga tingkat kesulitan: `EASY`, `NORMAL`, dan `HARD`.
- Musuh biasa, mini boss, dan boss akhir.
- Musuh dapat muncul dari depan, kiri, kanan, dan atas.
- Empat dari sepuluh stage dipilih secara acak sebagai stage spesial.
- Mekanisme helikopter yang dapat dinaiki dan dikendalikan pemain.
- Pistol, SMG, dan granat.
- Sistem lompatan biasa dan double jump.
- Sistem parry, guard, dan guard stamina.
- Sistem healing manual melalui medkit dengan pemulihan 35 HP.
- Crate khusus yang menambah persediaan medkit.
- Serangan Katana otomatis saat musuh berjarak dekat dan tombol tembak digunakan.
- Efek ledakan, partikel, screen shake, audio, dan teks skor.
- Musik latar menegangkan yang dibuat secara prosedural.
- Tombol ikon musik untuk mengaktifkan atau mematikan audio.
- Menu pengaturan dengan kontrol volume, keybind, reset game, dan kembali ke menu.
- High score tersimpan melalui `localStorage`.

---

## Cara Bermain

1. Baca prologue pembuka yang menjelaskan serangan Dr. Octolontol dan tujuan operasi.
2. Lewati prologue atau lanjutkan ke layar pemilihan misi.
3. Pilih tingkat kesulitan.
4. Pilih level awal.
5. Tekan tombol **PRESS START**.
6. Gerakkan pemain, menghindar dari serangan, dan gunakan senjata untuk mengalahkan musuh.
7. Kelilingi arena dan kumpulkan crate untuk memulihkan HP atau mendapatkan SMG.
8. Kalahkan mini boss di akhir setiap stage.
9. Di stage terakhir, kalahkan **Dr. Octolontol** untuk menyelesaikan operasi.

## Prologue dan Tujuan Cerita

Saat game dibuka, layar prologue memperkenalkan latar kota yang diserang, ancaman Proyek KHAOS milik Dr. Octolontol, serta tujuan pemain untuk menembus sepuluh sektor.

Prologue terdiri atas empat layar narasi:

- Kehancuran kota dan hilangnya jalur komunikasi.
- Ancaman mesin KHAOS yang dapat menghancurkan pertahanan kota.
- Perintah operasi bagi pemain sebagai garis depan terakhir.
- Tujuan akhir untuk menghancurkan Dr. Octolontol di Level 10.

Pemain dapat menekan tombol **LANJUTKAN**, **MASUK KE MISI**, atau **LEWATI**. Tombol **Enter** dan panah kanan juga dapat digunakan untuk maju.

### Pemilihan Perangkat

Setelah prologue selesai, pemain memilih **PC / Laptop** atau **Handphone**.

- Pilihan PC menggunakan keyboard dan kontrol lama.
- Pilihan Handphone menampilkan analog sentuh dan tombol tembak, granat, heal, lompat, serta helikopter.
- Tombol helikopter hanya muncul saat pemain berada dekat helikopter atau sedang mengendarainya.
- Pilihan perangkat tersimpan pada `localStorage` sebagai `steelslug_device`.

---

## Kontrol

| Aksi | Tombol |
|---|---|
| Jalan kiri | `A` atau `Arrow Left` |
| Jalan kanan | `D` atau `Arrow Right` |
| Lompat / double jump | `W` atau `Arrow Up` |
| Tahan serangan / parry | `S` atau `Arrow Down` |
| Tembak | `J` atau `Space` |
| Lempar granat | `K` atau `G` |
| Naik atau turun helikopter | `E` |
| Menggunakan medkit healing | `H` |
| Serangan Katana | Otomatis saat menembak dengan musuh dalam jarak dekat |
| Aktifkan / matikan musik | Tombol `♫ ON` / `♫ OFF` |
| Membuka pengaturan | Tombol `⚙ SETTING` |

### Kontrol Handphone

- Analog kiri menggerakkan karakter ke kiri dan kanan.
- Analog atas melompat; analog bawah melakukan guard pada mode darat.
- Tombol tembak menembak atau menggunakan Katana otomatis saat musuh dekat.
- Tombol granat, heal, dan lompat tersedia sebagai ikon sentuh.
- Tombol Heli muncul saat helikopter dapat dinaiki dan berubah menjadi TURUN saat sedang dinaiki.

Tidak ada mekanisme reload manual. Pistol mengisi ulang secara otomatis, sedangkan SMG memiliki kapasitas maksimum **40 peluru**.

---

## Sistem Permainan

### Stage dan Tema

Permainan memiliki sepuluh stage. Setiap stage menggunakan kombinasi warna langit, pegunungan, dan tanah yang didefinisikan di `LEVEL_THEMES`.

Stage terakhir memuat boss utama:

- **Dr. Octolontol**
- HP boss dipengaruhi tingkat kesulitan
- Boss memiliki pola tembakan kipas dan meriam energi

Setiap stage non-akhir memiliki mini boss bertipe armor tank.

### Stage Spesial

Sistem memilih empat nomor stage secara acak dari sepuluh stage yang tersedia sebelum run dimulai. Implementasinya menggunakan pengacakan array dan pemilihan empat elemen pertama.

Setiap stage spesial dapat menampilkan salah satu event:

- `AMBUSH MULTI-SISI`
- `SERANGAN UDARA`
- `DROP ZONA TEMPUR`

Pada stage spesial, musuh dapat muncul dari:

- Depan
- Sisi kiri
- Sisi kanan
- Posisi atas yang kemudian turun menuju tanah

### Senjata

| Senjata | Kapasitas | Perilaku |
|---|---:|---|
| Pistol | 12 peluru | Tembakan tunggal, kecepatan menembak sedang |
| SMG | 40 peluru | Tembakan otomatis lebih lambat daripada tembakan SMG berkecepatan tinggi |
| Granat | Tidak terbatas | Meledak setelah dua pantulan atau mengenai musuh |

Pada sistem saat ini, pistol memiliki isi otomatis. Saat peluru habis, magazennya dikembalikan ke ukuran penuh. SMG diperoleh dari crate bertipe `H`.

### Helikopter

Helikopter muncul pada stage spesial. Pemain dapat mendekati helikopter dan menekan `E` untuk naik.

Saat berada dekat helikopter, indikator `[E] NAIK HELI` tampil di atas arena. Saat menaiki helikopter, pemain masuk ke dalam kokpit dan karakter luar tidak lagi digambar.

- Helikopter memiliki HP **420**, setara dengan tank baja.
- Durasi maksimum penggunaan adalah **10 detik**.
- Indikator atas helikopter menampilkan waktu tersisa, HP helikopter, dan tombol keluar.
- Tembakan saat menaiki helikopter menggunakan **auto-aim** dan hanya aktif di dalam helikopter.
- Helikopter otomatis meledak ketika waktu habis atau HP habis.
- Ledakan helikopter dapat melukai pemain dan melemparkannya keluar dari kendaraan.

Saat berada di dalam helikopter:

- Gerakan horizontal dikendalikan dengan `A`/`D` atau `Arrow Left`/`Arrow Right`.
- Helikopter dapat naik dengan `W` atau `Arrow Up`.
- Helikopter dapat turun dengan `S` atau `Arrow Down`.
- Tekan `E` kembali untuk turun dari helikopter.

Posisi helikopter selalu mengikuti pemain selama mekanisme transportasi aktif.

### Pertahanan dan Parry

Pemain dapat menahan serangan dengan `S` atau `Arrow Down`.

- Guard mengurangi stamina.
- Serangan dapat diblokir.
- Parry aktif saat jendela parry terbuka.
- Peluru yang diparry dapat dipantulkan kembali ke musuh.
- Jika stamina habis, serangan musuh dapat mengenai HP pemain.

### Sistem Healing

Pemain memulai setiap run dengan **2 medkit**. Medkit dapat digunakan dengan tombol `H` atau keybind Healing yang telah diatur pada menu pengaturan.

- Setiap medkit memulihkan maksimal 35 HP.
- Pemulihan tidak berjalan jika HP sudah penuh.
- Medkit tidak dapat digunakan berulang kali dalam cooldown singkat.
- Jumlah medkit ditampilkan pada HUD sebagai `HP • MED`.
- Crate hijau bertanda `M` menambah hingga 2 medkit dengan batas maksimum 5.
- Crate hijau bertanda `+` memulihkan 50 HP secara langsung.

### Serangan Katana Dekat

Serangan Katana telah disatukan dengan aksi tembak pistol atau SMG. Katana tidak memiliki tombol terpisah.

- Tekan `J` atau `Space` saat musuh berada dalam radius dekat.
- Sistem mendeteksi musuh biasa, mini boss, atau boss akhir di sekitar karakter.
- Musuh biasa langsung dikalahkan jika terkena serangan Katana.
- Serangan boss memberikan kerusakan khusus dan tetap mengikuti cooldown.
- Katana tidak dapat digunakan secara spam dengan cooldown 75 frame.
- Ikon Katana ditampilkan di atas kepala pemain.
- Lingkaran biru di sekitar ikon Katana menunjukkan kemajuan cooldown.

### Kesulitan

Konfigurasi kesulitan mengatur:

- HP musuh
- Kerusakan musuh
- Kecepatan tembakan musuh
- HP boss
- Pengali skor

### Menu Pengaturan

Menu **SETTING** dapat dibuka dari header game, baik saat berada di menu maupun saat permainan aktif. Saat dibuka selama permainan berlangsung, logika game dan musik latar dihentikan sementara.

Menu pengaturan menyediakan:

- Pengaturan volume gabungan untuk musik dan efek suara.
- Pengubahan keybind untuk jalan, lompat, guard, tembakan, granat, dan helikopter.
- Deteksi keybind ganda agar satu tombol tidak dipakai untuk aksi berbeda.
- Tombol **RESET SETTING** untuk mengembalikan volume, musik, dan keybind ke default.
- Tombol **RESET GAME** untuk menghapus skor berjalan, high score, dan memulai ulang dari Level 1.
- Tombol **MENU UTAMA** untuk kembali ke layar mission start.
- Penyimpanan pengaturan melalui `localStorage`.

---

## Struktur Project

```text
deadl1st/
├── index.html     # Struktur halaman, HUD, overlay, dan kontrol
├── style.css      # Tampilan arcade cabinet, CRT, HUD, dan responsivitas
├── game.js        # Logika permainan, physics, musuh, stage, dan rendering
├── favicon.svg    # Ikon situs berupa pejuang memegang senjata
└── README.md      # Dokumentasi project
```

---

## Penjelasan Kode

### `index.html`

`index.html` menyusun seluruh elemen antarmuka game:

- `canvas#gameCanvas` sebagai area utama rendering.
- HUD untuk skor, waktu, senjata, HP, dan stamina.
- Overlay awal untuk pemilihan difficulty dan level.
- Tombol untuk memulai atau mengulang permainan.
- Hubungan ke `style.css`, `game.js`, dan `favicon.svg`.

Canvas menggunakan ukuran logical **800 × 450 piksel**. Ukuran visual dapat berubah melalui CSS tanpa mengubah koordinat permainan.

### `style.css`

CSS bertanggung jawab terhadap tampilan:

- Desain arcade cabinet.
- Latar CRT dan garis scanline.
- Panel HUD.
- Overlay permainan.
- Tombol pilihan dan tombol start.
- Indikator HP serta guard stamina.

CSS menggunakan layout responsif dengan `max-width: 860px` dan `aspect-ratio: 800 / 450`.

### `game.js`

#### Konfigurasi dan State

Game menyimpan kondisi utama pada variabel seperti:

- `gameState`: status `START`, `PLAYING`, atau `OVER`.
- `currentLevel`: stage yang sedang dimainkan.
- `currentDifficulty`: konfigurasi kesulitan aktif.
- `score`: skor pemain.
- `cameraX`: posisi kamera horizontal.
- `timeLeft`: waktu tersisa pada stage.
- `specialEventStages`: empat stage spesial yang dipilih acak.

Objek `player` menyimpan posisi, kecepatan, HP, stamina, arah hadap, senjata, amunisi, dan status helikopter.

#### Input

`window.addEventListener('keydown')` mencatat tombol yang sedang ditekan ke objek `keys`. Tombol aksi seperti lompat, parry, dan naik helikopter disimpan sebagai event *pressed once* agar tidak terus dijalankan setiap frame.

`window.addEventListener('keyup')` menghapus status tombol yang dilepas.

#### Setup Stage

Fungsi `setupLevel(levelNum, resetRunStats)` bertugas:

1. Mengatur stage aktif.
2. Mereset posisi dan status pemain.
3. Mereset kamera dan timer.
4. Membentuk crate.
5. Membuat musuh sesuai level.
6. Menentukan stage spesial.
7. Membuat helikopter jika stage memiliki event.
8. Membuat mini boss atau boss akhir.

#### Update Game

Fungsi `update()` dijalankan setiap frame dan mengatur:

- Gerakan pemain.
- Lompat dan double jump.
- Guard serta parry.
- Mekanisme helikopter.
- Tembakan pistol atau SMG.
- Granat.
- Gerakan musuh.
- Serangan boss.
- Collision bullet dan pemain.
- Collision crate.
- Efek partikel.
- Perubahan status stage.

#### Rendering

Fungsi `draw()` bertanggung jawab menggambar game:

- Langit dan pegunungan.
- Tanah dan grid arena.
- Crate.
- Musuh.
- Mini boss.
- Dr. Octolontol.
- Helikopter.
- Peluru dan granat.
- Partikel dan ledakan.
- Karakter pemain.
- Teks skor mengambang.

Fungsi khusus seperti `drawHero()`, `drawSoldier()`, dan `drawDrOctolontol()` menangani gambar karakter melalui Canvas 2D.

#### Game Loop

Loop utama terdiri atas dua langkah:

```javascript
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}
```

`update()` memproses logika permainan, sedangkan `draw()` menggambarkan keadaan terbaru ke canvas.

#### Audio

`playSound(type)` menggunakan `Web Audio API`. Fungsi ini menghasilkan suara untuk tembakan, ledakan, lompat, parry, power-up, dan aksi lain tanpa membutuhkan aset audio eksternal.

Musik latar menggunakan sistem audio prosedural yang terdiri atas bass, pola ritmis, dan notasi bernuansa minor. Sistem ini dijalankan oleh `startTenseMusic()` dan `playTenseMusicStep()` sehingga tidak memerlukan file audio eksternal.

Musik dimulai setelah pemain menekan **PRESS START**. Tombol `♫ ON` di bagian atas game dapat digunakan untuk mematikan musik menjadi `♫ OFF`, atau mengaktifkannya kembali. Musik berhenti otomatis saat permainan berakhir.

Volume dapat diatur melalui slider pada menu **SETTING**. Nilai volume dikalikan sebagai gain master pada `AudioContext`, sehingga musik dan seluruh efek suara berubah secara bersamaan.

#### High Score

Skor tertinggi disimpan pada browser menggunakan key:

```text
steelslug_hi
```

Nilai ini dibaca melalui `localStorage.getItem()` dan disimpan kembali melalui `localStorage.setItem()`.

---

## Cara Menjalankan

Tidak diperlukan instalasi package atau build process.

### Metode 1: Membuka Langsung

Buka file [index.html](./index.html) menggunakan browser modern.

### Metode 2: Menggunakan Local Server

Untuk hasil yang lebih konsisten, jalankan server lokal dari folder project.

Contoh menggunakan Python:

```bash
python -m http.server 5500
```

Kemudian buka:

```text
http://localhost:5500
```

Contoh menggunakan VS Code:

1. Buka folder project.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`.
4. Pilih **Open with Live Server**.

---

## Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript ES6
- Canvas 2D API
- Web Audio API
- Browser `localStorage`

---

## Lisensi dan Kredit

Project ini dikembangkan sebagai game arcade browser oleh **Muhammad Fikry Auladi Insani** Dari **Univeritas Logistik Dan Bisnis Internasional** Dengan Program **D4 Teknik Informatika**.