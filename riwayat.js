// =========================
// RENDER RIWAYAT
// =========================

function renderRiwayat() {
    const riwayatContainer = document.getElementById("riwayatContainer");
    if (!riwayatContainer) return;

    const riwayat = getRiwayat();
    riwayatContainer.innerHTML = "";

    if (riwayat.length === 0) {
        riwayatContainer.innerHTML = `
            <div class="riwayat-card">
                <h3>Belum Ada Setoran</h3>
                <p>Data setoran akan muncul di sini.</p>
            </div>
        `;
        return;
    }

    riwayat.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "riwayat-card";

        card.innerHTML = `
            <h3>${item.berat} Kg</h3>
            <p>${item.jenis}</p>
            <p>${item.tanggal}</p>
        `;

        card.addEventListener("click", () => {
            showDetail(item, index);
        });

        riwayatContainer.appendChild(card);
    });
}

// =========================
// DETAIL
// =========================

function showDetail(data, index) {
    const detailContainer = document.getElementById("detailContainer");
    if (!detailContainer) return;

    detailContainer.innerHTML = `
        <div class="detail-item">
            <strong>Nama :</strong> ${data.nama}
        </div>
        <div class="detail-item">
            <strong>Jenis Sampah :</strong> ${data.jenis}
        </div>
        <div class="detail-item">
            <strong>Berat :</strong> ${data.berat} Kg
        </div>
        <div class="detail-item">
            <strong>Tanggal :</strong> ${data.tanggal}
        </div>
        <div class="detail-item">
            <strong>Poin :</strong> ${data.poin}
        </div>
        <button class="delete-riwayat" id="btnHapusRiwayat">
            Hapus Riwayat
        </button>
    `;

    const btnHapus = document.getElementById("btnHapusRiwayat");
    if (btnHapus) {
        btnHapus.addEventListener("click", () => {
            hapusRiwayat(index);
        });
    }

    if (typeof goToDetail === "function") {
        goToDetail();
    } else {
        hideAllPages();
        const detailPage = document.getElementById("detailPage");
        if (detailPage) detailPage.classList.add("active");
    }
}

// =========================
// HAPUS RIWAYAT
// =========================

function hapusRiwayat(index) {
    if (!confirm("Yakin ingin menghapus riwayat ini?")) return;

    const deletedData = deleteRiwayat(index);

    if (!deletedData) {
        alert("Data tidak ditemukan.");
        return;
    }

    reduceSaldo(deletedData.poin);
    updateSaldo();
    renderRiwayat();

    alert("Riwayat berhasil dihapus.");

    if (typeof goToRiwayat === "function") {
        goToRiwayat();
    } else {
        hideAllPages();
        const riwayatPage = document.getElementById("riwayatPage");
        if (riwayatPage) riwayatPage.classList.add("active");
    }
}

// =========================
// REFRESH SAAT HALAMAN DIBUKA
// =========================

document.addEventListener("DOMContentLoaded", () => {
    renderRiwayat();
});

// =========================
// UTILITAS
// =========================

function getTotalPoinRiwayat() {
    const riwayat = getRiwayat();
    return riwayat.reduce((total, item) => total + Number(item.poin || 0), 0);
}

function getTotalBeratRiwayat() {
    const riwayat = getRiwayat();
    return riwayat.reduce((total, item) => total + Number(item.berat || 0), 0);
}

function getJumlahRiwayat() {
    return getRiwayat().length;
}