// ======================================
// 1. ARRAY DAN OBJECT
// DATA BUKU
// ======================================

const buku = [
    {
        id: 1,
        nama: "Belajar HTML dan CSS",
        kategori: "Teknologi",
        harga: 85000,
        gambar: "img/Buku1.jpg"
    },
    {
        id: 2,
        nama: "JavaScript untuk Pemula",
        kategori: "Teknologi",
        harga: 95000,
        gambar: "img/Buku4.jpg"
    },
    {
        id: 3,
        nama: "Menjadi Pendidik Kreatif",
        kategori: "Pendidikan",
        harga: 70000,
        gambar: "img/Buku2.jpg"
    },
    {
        id: 4,
        nama: "Bisnis Digital",
        kategori: "Bisnis",
        harga: 110000,
        gambar: "img/Buku3.jpg"
    },
    {
        id: 5,
        nama: "Logika Pemrograman",
        kategori: "Teknologi",
        harga: 90000,
        gambar: "img/Buku5.jpg"
    }
];

// ======================================
// 2. FUNCTION FORMAT RUPIAH
// ======================================

function rupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// ======================================
// 3. FUNCTION LOCAL STORAGE
// ======================================

function ambilKeranjang() {
    let data = localStorage.getItem("keranjangBuku");

    if (data) {
        try {
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    return [];
}

function simpanKeranjang(data) {
    localStorage.setItem("keranjangBuku", JSON.stringify(data));
    updateJumlahKeranjang();
}

// ======================================
// 4. UPDATE JUMLAH KERANJANG
// ======================================

function updateJumlahKeranjang() {
    let jumlah = 0;

    ambilKeranjang().forEach(function (item) {
        jumlah += Number(item.qty) || 0;
    });

    $(".jumlahKeranjang").text(jumlah);
}

// ======================================
// 5. FUNCTION MEMBUAT KARTU BUKU
// ======================================

function kartuBuku(item) {
    return `
        <div class="product-card">
            <img src="${item.gambar}" alt="${item.nama}"
                 onerror="this.onerror=null;this.src='https://placehold.co/400x500?text=Gambar+Buku'">
            <p class="category">${item.kategori}</p>
            <h3>${item.nama}</h3>
            <p class="price">${rupiah(item.harga)}</p>
            <button class="btn tambahBuku" data-id="${item.id}">
                Tambah ke Keranjang
            </button>
        </div>
    `;
}

// ======================================
// 6. FUNCTION MENAMPILKAN DAFTAR BUKU
// ======================================

function tampilkanBuku(target, data) {
    let html = "";

    if (data.length === 0) {
        html = '<p class="empty">Buku yang dicari tidak ditemukan.</p>';
    } else {
        data.forEach(function (item) {
            html += kartuBuku(item);
        });
    }

    $(target).html(html);
}

// ======================================
// 7. FUNCTION TAMBAH KE KERANJANG
// ======================================

function tambahBuku(id) {
    let keranjang = ambilKeranjang();

    let bukuDipilih = buku.find(function (item) {
        return item.id === id;
    });

    if (!bukuDipilih) {
        alert("Data buku tidak ditemukan.");
        return;
    }

    let sudahAda = keranjang.find(function (item) {
        return item.id === id;
    });

    if (sudahAda) {
        sudahAda.qty++;
    } else {
        keranjang.push({
            ...bukuDipilih,
            qty: 1
        });
    }

    simpanKeranjang(keranjang);
    alert("Buku berhasil ditambahkan ke keranjang!");
}

// ======================================
// 8. FUNCTION MENAMPILKAN KERANJANG
// ======================================

function tampilkanKeranjang() {
    let keranjang = ambilKeranjang();
    let html = "";

    if (keranjang.length === 0) {
        $("#daftarPembelian").html(
            '<p class="empty">Keranjang masih kosong. Silakan pilih buku terlebih dahulu.</p>'
        );
        hitungPembayaran();
        return;
    }

    keranjang.forEach(function (item) {
        html += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.gambar}" alt="${item.nama}" class="cart-image"
                     onerror="this.onerror=null;this.src='https://placehold.co/400x500?text=Gambar+Buku'">
                <div class="cart-info">
                    <strong>${item.nama}</strong>
                    <p>${item.kategori}</p>
                    <p>${rupiah(item.harga)}</p>
                    <p>Subtotal: ${rupiah(item.harga * item.qty)}</p>
                </div>
                <div class="cart-actions">
                    <input type="number" class="jumlahBuku" min="1" value="${item.qty}">
                    <button class="remove hapusBuku">Hapus</button>
                </div>
            </div>
        `;
    });

    $("#daftarPembelian").html(html);
    hitungPembayaran();
}

// ======================================
// 9. FUNCTION MENGHITUNG PEMBAYARAN
// ======================================

function hitungPembayaran() {
    let keranjang = ambilKeranjang();
    let total = 0;

    // PERULANGAN UNTUK MENGHITUNG TOTAL
    keranjang.forEach(function (item) {
        let subtotal = item.harga * item.qty;
        total += subtotal;
    });

    // IF ELSE UNTUK MENENTUKAN DISKON
    let diskon = 0;

    if (total >= 250000) {
        diskon = total * 0.1;
    } else {
        diskon = 0;
    }

    let totalBayar = total - diskon;

    // MENAMPILKAN HASIL KE HTML
    $("#totalTransaksi").text(rupiah(total));
    $("#nilaiDiskon").text(rupiah(diskon));
    $("#totalBayar").text(rupiah(totalBayar));
}

// ======================================
// 10. JQUERY DOCUMENT READY
// ======================================

$(document).ready(function () {
    updateJumlahKeranjang();

    // MENAMPILKAN BUKU UNGGULAN DI HOME
    if ($("#bukuUnggulan").length) {
        tampilkanBuku("#bukuUnggulan", buku.slice(0, 3));
    }

    // MENAMPILKAN SEMUA BUKU
    if ($("#daftarBuku").length) {
        tampilkanBuku("#daftarBuku", buku);
    }

    // MENAMPILKAN KERANJANG
    if ($("#daftarPembelian").length) {
        tampilkanKeranjang();
    }

    // ==================================
    // 11. EVENT JQUERY TAMBAH BUKU
    // ==================================

    $(document).on("click", ".tambahBuku", function () {
        let id = Number($(this).data("id"));
        tambahBuku(id);
    });

    // ==================================
    // 12. PENCARIAN DAN FILTER BUKU
    // ==================================

    $("#cariBuku, #filterKategori").on("input change", function () {
        let kata = $("#cariBuku").val().toLowerCase();
        let kategori = $("#filterKategori").val();

        let hasil = buku.filter(function (item) {
            let cocokNama = item.nama.toLowerCase().includes(kata);
            let cocokKategori = item.kategori.toLowerCase().includes(kata);
            let cocokFilter = kategori === "semua" ||
                item.kategori.toLowerCase() === kategori.toLowerCase();

            return (cocokNama || cocokKategori) && cocokFilter;
        });

        tampilkanBuku("#daftarBuku", hasil);
    });

    // ==================================
    // 13. MENGUBAH JUMLAH PEMBELIAN
    // ==================================

    $(document).on("change", ".jumlahBuku", function () {
        let id = Number($(this).closest(".cart-item").data("id"));
        let jumlah = Number($(this).val());

        if (jumlah <= 0 || !Number.isInteger(jumlah)) {
            alert("Jumlah pembelian harus lebih dari 0!");
            tampilkanKeranjang();
            return;
        }

        let keranjang = ambilKeranjang();

        keranjang = keranjang.map(function (item) {
            if (item.id === id) {
                item.qty = jumlah;
            }
            return item;
        });

        simpanKeranjang(keranjang);
        tampilkanKeranjang();
    });

    // ==================================
    // 14. MENGHAPUS BUKU DARI KERANJANG
    // ==================================

    $(document).on("click", ".hapusBuku", function () {
        let id = Number($(this).closest(".cart-item").data("id"));

        let keranjang = ambilKeranjang().filter(function (item) {
            return item.id !== id;
        });

        simpanKeranjang(keranjang);
        tampilkanKeranjang();
    });

    // ==================================
    // 15. KOSONGKAN KERANJANG
    // ==================================

    $("#kosongKeranjang").click(function () {
        simpanKeranjang([]);
        tampilkanKeranjang();
        $("#pesananPembelian")
            .text("Keranjang berhasil dikosongkan.")
            .css("color", "green");
    });

    // ==================================
    // 16. PROSES PESANAN
    // ==================================

    $("#prosesPemesanan").click(function () {
        let nama = $("#namaPembeli").val().trim();
        let keranjang = ambilKeranjang();

        if (nama === "") {
            $("#pesananPembelian")
                .text("Nama pembeli wajib diisi!")
                .css("color", "red");
        } else if (keranjang.length === 0) {
            $("#pesananPembelian")
                .text("Keranjang masih kosong!")
                .css("color", "red");
        } else {
            let total = keranjang.reduce(function (jumlah, item) {
                return jumlah + (item.harga * item.qty);
            }, 0);

            let diskon = total >= 250000 ? total * 0.1 : 0;
            let pembayaran = total - diskon;

            $("#pesananPembelian")
                .text("Terima kasih " + nama + ". Pesanan berhasil diproses dengan total pembayaran " + rupiah(pembayaran) + ".")
                .css("color", "green");

            // Keranjang dikosongkan setelah pesanan berhasil
            simpanKeranjang([]);
            tampilkanKeranjang();
            $("#namaPembeli").val("");
        }
    });
});
