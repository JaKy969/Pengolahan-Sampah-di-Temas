// =========================
// CLEAR FORM
// =========================
function clearSetorForm() {
    const namaSetor = document.getElementById("namaSetor");
    const jenisSampah = document.getElementById("jenisSampah");
    const beratSampah = document.getElementById("beratSampah");
    const tanggalSetor = document.getElementById("tanggalSetor");

    if (namaSetor) namaSetor.value = "";
    if (jenisSampah) jenisSampah.value = "";
    if (beratSampah) beratSampah.value = "";
    if (tanggalSetor) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        tanggalSetor.value = `${year}-${month}-${day}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {

    const beratSampah = document.getElementById("beratSampah");
    const deleteForm = document.getElementById("deleteForm");
    const saveSetoran = document.getElementById("saveSetoran");
    const tanggalSetor = document.getElementById("tanggalSetor");

    // Auto set tanggal hari ini
    if (tanggalSetor) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        tanggalSetor.value = `${year}-${month}-${day}`;
    }

    // Validasi Input Berat
    if (beratSampah) {
        beratSampah.addEventListener("input", () => {
            let value = beratSampah.value;
            value = value.replace(/[^0-9.]/g, "");
            const dots = value.split(".");
            if (dots.length > 2) {
                value = dots[0] + "." + dots.slice(1).join("");
            }
            beratSampah.value = value;
        });
    }

    // Delete / Reset Form
    if (deleteForm) {
        deleteForm.addEventListener("click", () => {
            if (confirm("Hapus seluruh data yang sedang diisi?")) {
                clearSetorForm();
            }
        });
    }

    // Save Setoran
    if (saveSetoran) {
        saveSetoran.addEventListener("click", () => {
            const namaSetor = document.getElementById("namaSetor");
            const jenisSampah = document.getElementById("jenisSampah");

            const nama = namaSetor ? namaSetor.value.trim() : "";
            const jenis = jenisSampah ? jenisSampah.value : "";
            const berat = parseFloat(beratSampah ? beratSampah.value : 0);
            const tanggal = tanggalSetor ? tanggalSetor.value : "";

            if (!nama || !jenis || !tanggal || isNaN(berat)) {
                alert("Semua data wajib diisi!");
                return;
            }

            if (berat <= 0) {
                alert("Berat sampah harus lebih dari 0 kg!");
                return;
            }

            const poin = calculatePoints(berat);

            const dataSetoran = {
                id: generateId(),
                nama: nama,
                jenis: jenis,
                berat: berat,
                tanggal: tanggal,
                poin: poin
            };

            addRiwayat(dataSetoran);
            addSaldo(poin);

            if (typeof updateSaldo === "function") updateSaldo();

            clearSetorForm();

            if (typeof goToSuccess === "function") {
                goToSuccess();
            } else {
                hideAllPages();
                const successPage = document.getElementById("successPage");
                if (successPage) successPage.classList.add("active");
            }
        });
    }

    // Enter Key Handler hanya pada area form setor
    const setorPage = document.getElementById("setorPage");
    if (setorPage) {
        setorPage.addEventListener("keydown", (event) => {
            if (event.key === "Enter" && saveSetoran) {
                event.preventDefault();
                saveSetoran.click();
            }
        });
    }

});

// =========================
// DEBUG INFO
// =========================
function getTotalSetoran() {
    return getRiwayat().length;
}

function getTotalBerat() {
    const riwayat = getRiwayat();
    return riwayat.reduce((acc, item) => acc + Number(item.berat || 0), 0);
}