// =========================
// STORAGE HELPER
// =========================

function getUsers() {

    return JSON.parse(
        localStorage.getItem("users")
    ) || [];

}

function saveUsers(users) {

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

}

// =========================
// CURRENT USER
// =========================

function getCurrentUsername() {

    return sessionStorage.getItem(
        "currentUser"
    );

}

function getCurrentUserData() {

    const username =
        getCurrentUsername();

    if (!username) return null;

    const users =
        getUsers();

    return users.find(
        user =>
        user.username === username
    );

}

// =========================
// UPDATE USER
// =========================

function updateCurrentUserData(updatedUser) {

    let users =
        getUsers();

    const index =
        users.findIndex(
            user =>
            user.username === updatedUser.username
        );

    if (index === -1) return;

    users[index] = updatedUser;

    saveUsers(users);

}

// =========================
// SALDO
// =========================

function getSaldo() {

    const user =
        getCurrentUserData();

    if (!user) return 0;

    return user.saldo || 0;

}

function setSaldo(value) {

    const user =
        getCurrentUserData();

    if (!user) return;

    user.saldo = Math.floor(value);

    updateCurrentUserData(user);

}

function addSaldo(value) {

    const user =
        getCurrentUserData();

    if (!user) return;

    user.saldo =
        Math.floor(
            (user.saldo || 0) + value
        );

    updateCurrentUserData(user);

}

function reduceSaldo(value) {

    const user =
        getCurrentUserData();

    if (!user) return;

    user.saldo =
        Math.max(
            0,
            Math.floor(
                (user.saldo || 0) - value
            )
        );

    updateCurrentUserData(user);

}

// =========================
// RIWAYAT
// =========================

function getRiwayat() {

    const user =
        getCurrentUserData();

    if (!user) return [];

    return user.riwayat || [];

}

function saveRiwayat(riwayat) {

    const user =
        getCurrentUserData();

    if (!user) return;

    user.riwayat = riwayat;

    updateCurrentUserData(user);

}

function addRiwayat(data) {

    const user =
        getCurrentUserData();

    if (!user) return;

    if (!user.riwayat) {
        user.riwayat = [];
    }

    user.riwayat.push(data);

    updateCurrentUserData(user);

}

function deleteRiwayat(index) {

    const user =
        getCurrentUserData();

    if (!user) return null;

    if (!user.riwayat) {
        user.riwayat = [];
    }

    if (
        index < 0 ||
        index >= user.riwayat.length
    ) {
        return null;
    }

    const deletedData =
        user.riwayat[index];

    user.riwayat.splice(index, 1);

    updateCurrentUserData(user);

    return deletedData;

}

// =========================
// POINT CALCULATOR
// =========================

function calculatePoints(weight) {

    return Math.floor(
        Number(weight) * 10
    );

}

// =========================
// UPDATE SALDO DISPLAY
// =========================

function updateSaldo() {

    const saldoDisplay =
        document.getElementById(
            "saldoDisplay"
        );

    if (!saldoDisplay) return;

    saldoDisplay.textContent =
        getSaldo();

}

// =========================
// DETAIL FORMATTER
// =========================

function createDetailHTML(data) {

    return `
        <div class="detail-item">
            <strong>Nama:</strong>
            ${data.nama}
        </div>

        <div class="detail-item">
            <strong>Jenis Sampah:</strong>
            ${data.jenis}
        </div>

        <div class="detail-item">
            <strong>Berat:</strong>
            ${data.berat} Kg
        </div>

        <div class="detail-item">
            <strong>Tanggal:</strong>
            ${data.tanggal}
        </div>

        <div class="detail-item">
            <strong>Poin:</strong>
            ${data.poin}
        </div>
    `;
}

// =========================
// GENERATE ID
// =========================

function generateId() {

    return (
        Date.now().toString() +
        Math.floor(
            Math.random() * 10000
        )
    );

}

// =========================
// AUTO REFRESH SALDO
// =========================

window.addEventListener("load", () => {

    if (
        typeof updateSaldo === "function"
    ) {
        updateSaldo();
    }

});