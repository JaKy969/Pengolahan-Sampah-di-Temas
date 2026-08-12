document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ELEMENT MENU
    // =========================
    const openSetor = document.getElementById("openSetor");
    const openRiwayat = document.getElementById("openRiwayat");
    const openSaldo = document.getElementById("openSaldo");
    const quitSuccess = document.getElementById("quitSuccess");
    const closeDetail = document.getElementById("closeDetail");

    // =========================
    // HALAMAN
    // =========================
    const setorPage = document.getElementById("setorPage");
    const riwayatPage = document.getElementById("riwayatPage");
    const saldoPage = document.getElementById("saldoPage");
    const dashboardPage = document.getElementById("dashboardPage");

    // =========================
    // BUKA MENU
    // =========================
    if (openSetor) {
        openSetor.addEventListener("click", () => {
            showPage(setorPage);
        });
    }

    if (openRiwayat) {
        openRiwayat.addEventListener("click", () => {
            showPage(riwayatPage);
            if (typeof renderRiwayat === "function") renderRiwayat();
        });
    }

    if (openSaldo) {
        openSaldo.addEventListener("click", () => {
            showPage(saldoPage);
            if (typeof updateSaldo === "function") updateSaldo();
        });
    }

    // =========================
    // TOMBOL KEMBALI
    // =========================
    const backButtons = document.querySelectorAll(".backBtn");
    backButtons.forEach(button => {
        button.addEventListener("click", () => {
            showPage(dashboardPage);
        });
    });

    // =========================
    // DETAIL PAGE CLOSE
    // =========================
    if (closeDetail) {
        closeDetail.addEventListener("click", () => {
            showPage(riwayatPage);
            if (typeof renderRiwayat === "function") renderRiwayat();
        });
    }

    // =========================
    // SUCCESS PAGE QUIT
    // =========================
    if (quitSuccess) {
        quitSuccess.addEventListener("click", () => {
            showPage(dashboardPage);
        });
    }

});

// =========================
// FUNGSI NAVIGASI GLOBAL
// =========================
function goToDashboard() {
    const page = document.getElementById("dashboardPage");
    if (page) showPage(page);
}

function goToSetor() {
    const page = document.getElementById("setorPage");
    if (page) showPage(page);
}

function goToRiwayat() {
    const page = document.getElementById("riwayatPage");
    if (page) {
        showPage(page);
        if (typeof renderRiwayat === "function") renderRiwayat();
    }
}

function goToSaldo() {
    const page = document.getElementById("saldoPage");
    if (page) {
        showPage(page);
        if (typeof updateSaldo === "function") updateSaldo();
    }
}

function goToSuccess() {
    const page = document.getElementById("successPage");
    if (page) showPage(page);
}

function goToDetail() {
    const page = document.getElementById("detailPage");
    if (page) showPage(page);
}