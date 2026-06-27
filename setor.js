// =========================
// ELEMENT
// =========================

const namaSetor =
    document.getElementById("namaSetor");

const jenisSampah =
    document.getElementById("jenisSampah");

const beratSampah =
    document.getElementById("beratSampah");

const tanggalSetor =
    document.getElementById("tanggalSetor");

const saveSetoran =
    document.getElementById("saveSetoran");

const deleteForm =
    document.getElementById("deleteForm");

// =========================
// CLEAR FORM
// =========================

function clearSetorForm() {

    namaSetor.value = "";
    jenisSampah.value = "";
    beratSampah.value = "";
    tanggalSetor.value = "";

}

// =========================
// VALIDASI BERAT
// =========================

beratSampah.addEventListener("input", () => {

    let value = beratSampah.value;

    value = value.replace(/[^0-9.]/g, "");

    const dots =
        value.split(".");

    if (dots.length > 2) {

        value =
            dots[0] +
            "." +
            dots.slice(1).join("");

    }

    beratSampah.value = value;

});

// =========================
// DELETE FORM
// =========================

deleteForm.addEventListener("click", () => {

    const confirmDelete =
        confirm(
            "Hapus seluruh data yang sedang diisi?"
        );

    if (!confirmDelete) return;

    clearSetorForm();

});

// =========================
// SAVE SETORAN
// =========================

saveSetoran.addEventListener("click", () => {

    const nama =
        namaSetor.value.trim();

    const jenis =
        jenisSampah.value;

    const berat =
        parseFloat(
            beratSampah.value
        );

    const tanggal =
        tanggalSetor.value;

    // =====================
    // VALIDASI
    // =====================

    if (
        !nama ||
        !jenis ||
        !tanggal ||
        isNaN(berat)
    ) {

        alert(
            "Semua data wajib diisi!"
        );

        return;

    }

    if (berat <= 0) {

        alert(
            "Berat sampah harus lebih dari 0 kg!"
        );

        return;

    }

    // =====================
    // HITUNG POIN
    // =====================

    const poin =
        calculatePoints(berat);

    // =====================
    // DATA SETORAN
    // =====================

    const dataSetoran = {

        id: generateId(),

        nama: nama,

        jenis: jenis,

        berat: berat,

        tanggal: tanggal,

        poin: poin

    };

    // =====================
    // SIMPAN RIWAYAT
    // =====================

    addRiwayat(dataSetoran);

    // =====================
    // TAMBAH SALDO
    // =====================

    addSaldo(poin);

    // =====================
    // UPDATE SALDO
    // =====================

    if (
        typeof updateSaldo ===
        "function"
    ) {

        updateSaldo();

    }

    // =====================
    // BERSIHKAN FORM
    // =====================

    clearSetorForm();

    // =====================
    // TAMPILKAN SUCCESS
    // =====================

    if (
        typeof goToSuccess ===
        "function"
    ) {

        goToSuccess();

    } else {

        hideAllPages();

        document
            .getElementById(
                "successPage"
            )
            .classList.add(
                "active"
            );

    }

});

// =========================
// AUTO TANGGAL HARI INI
// =========================

window.addEventListener("load", () => {

    if (tanggalSetor) {

        const today =
            new Date();

        const year =
            today.getFullYear();

        const month =
            String(
                today.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                today.getDate()
            ).padStart(2, "0");

        tanggalSetor.value =
            `${year}-${month}-${day}`;

    }

});

// =========================
// ENTER TO SAVE
// =========================

document.addEventListener(
    "keydown",
    (event) => {

        const setorAktif =
            document
            .getElementById(
                "setorPage"
            )
            .classList.contains(
                "active"
            );

        if (
            setorAktif &&
            event.key === "Enter"
        ) {

            saveSetoran.click();

        }

    }
);

// =========================
// DEBUG INFO
// =========================

function getTotalSetoran() {

    const riwayat =
        getRiwayat();

    return riwayat.length;

}

function getTotalBerat() {

    const riwayat =
        getRiwayat();

    let total = 0;

    riwayat.forEach(item => {

        total +=
            Number(item.berat);

    });

    return total;

}