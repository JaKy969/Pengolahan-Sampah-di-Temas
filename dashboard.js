// =========================
// ELEMENT MENU
// =========================

const openSetor =
    document.getElementById("openSetor");

const openRiwayat =
    document.getElementById("openRiwayat");

const openSaldo =
    document.getElementById("openSaldo");

const quitSuccess =
    document.getElementById("quitSuccess");

// =========================
// HALAMAN
// =========================

const setorPage =
    document.getElementById("setorPage");

const riwayatPage =
    document.getElementById("riwayatPage");

const saldoPage =
    document.getElementById("saldoPage");

const successPage =
    document.getElementById("successPage");

const detailPage =
    document.getElementById("detailPage");

// dashboardPage sudah dibuat di auth.js

// =========================
// BUKA MENU
// =========================

openSetor.addEventListener("click", () => {

    hideAllPages();
    setorPage.classList.add("active");

});

openRiwayat.addEventListener("click", () => {

    hideAllPages();
    riwayatPage.classList.add("active");

    if (typeof renderRiwayat === "function") {
        renderRiwayat();
    }

});

openSaldo.addEventListener("click", () => {

    hideAllPages();
    saldoPage.classList.add("active");

    if (typeof updateSaldo === "function") {
        updateSaldo();
    }

});

// =========================
// TOMBOL KEMBALI
// =========================

const backButtons =
    document.querySelectorAll(".backBtn");

backButtons.forEach(button => {

    button.addEventListener("click", () => {

        hideAllPages();

        dashboardPage.classList.add("active");

    });

});

// =========================
// DETAIL PAGE
// =========================

const closeDetail =
    document.getElementById("closeDetail");

if (closeDetail) {

    closeDetail.addEventListener("click", () => {

        hideAllPages();

        riwayatPage.classList.add("active");

        if (typeof renderRiwayat === "function") {
            renderRiwayat();
        }

    });

}

// =========================
// SUCCESS PAGE
// =========================

quitSuccess.addEventListener("click", () => {

    hideAllPages();

    dashboardPage.classList.add("active");

});

// =========================
// FUNGSI BANTU
// =========================

function goToDashboard() {

    hideAllPages();

    dashboardPage.classList.add("active");

}

function goToSetor() {

    hideAllPages();

    setorPage.classList.add("active");

}

function goToRiwayat() {

    hideAllPages();

    riwayatPage.classList.add("active");

    if (typeof renderRiwayat === "function") {
        renderRiwayat();
    }

}

function goToSaldo() {

    hideAllPages();

    saldoPage.classList.add("active");

    if (typeof updateSaldo === "function") {
        updateSaldo();
    }

}

function goToSuccess() {

    hideAllPages();

    successPage.classList.add("active");

}

function goToDetail() {

    hideAllPages();

    detailPage.classList.add("active");

}