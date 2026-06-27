// =========================
// ELEMENT
// =========================

const loginPage = document.getElementById("loginPage");
const signupPage = document.getElementById("signupPage");
const forgotPage = document.getElementById("forgotPage");
const dashboardPage = document.getElementById("dashboardPage");

const goSignup = document.getElementById("goSignup");
const goLogin = document.getElementById("goLogin");
const goForgotPassword = document.getElementById("goForgotPassword");
const backToLogin = document.getElementById("backToLogin");

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const resetPasswordBtn = document.getElementById("resetPasswordBtn");

const logoutBtn = document.getElementById("logoutBtn");

// =========================
// PAGE HELPER
// =========================

function hideAllPages() {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });
}

function showPage(page) {
    hideAllPages();
    page.classList.add("active");
}

// =========================
// NAVIGATION
// =========================

goSignup.addEventListener("click", () => {
    showPage(signupPage);
});

goLogin.addEventListener("click", () => {
    showPage(loginPage);
});

goForgotPassword.addEventListener("click", () => {
    showPage(forgotPage);
});

backToLogin.addEventListener("click", () => {
    showPage(loginPage);
});

// =========================
// SIGN UP
// =========================

signupBtn.addEventListener("click", () => {

    const username =
        document.getElementById("signupUsername")
        .value
        .trim();

    const password =
        document.getElementById("signupPassword")
        .value;

    const confirmPassword =
        document.getElementById("signupConfirmPassword")
        .value;

    if (!username || !password || !confirmPassword) {
        alert("Semua data wajib diisi!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Konfirmasi password tidak cocok!");
        return;
    }

    let users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    const userExists =
        users.some(
            user => user.username === username
        );

    if (userExists) {
        alert("Username sudah digunakan!");
        return;
    }

    users.push({
        username: username,
        password: password,
        saldo: 0,
        riwayat: []
    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Akun berhasil dibuat!");

    document.getElementById("signupUsername").value = "";
    document.getElementById("signupPassword").value = "";
    document.getElementById("signupConfirmPassword").value = "";

    showPage(loginPage);

});

// =========================
// LOGIN
// =========================

loginBtn.addEventListener("click", () => {

    const username =
        document.getElementById("loginUsername")
        .value
        .trim();

    const password =
        document.getElementById("loginPassword")
        .value;

    let users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    const user =
        users.find(
            u =>
            u.username === username &&
            u.password === password
        );

    if (!user) {
        alert("Username atau password salah!");
        return;
    }

    sessionStorage.setItem(
        "currentUser",
        username
    );

    const displayUsername =
        document.getElementById("displayUsername");

    if (displayUsername) {
        displayUsername.textContent = username;
    }

    document.getElementById("loginUsername").value = "";
    document.getElementById("loginPassword").value = "";

    showPage(dashboardPage);

    if (typeof updateSaldo === "function") {
        updateSaldo();
    }

    if (typeof renderRiwayat === "function") {
        renderRiwayat();
    }

});

// =========================
// RESET PASSWORD
// =========================

resetPasswordBtn.addEventListener("click", () => {

    const username =
        document.getElementById("forgotUsername")
        .value
        .trim();

    const newPassword =
        document.getElementById("newPassword")
        .value;

    if (!username || !newPassword) {
        alert("Lengkapi data!");
        return;
    }

    let users =
        JSON.parse(localStorage.getItem("users"))
        || [];

    const userIndex =
        users.findIndex(
            user =>
            user.username === username
        );

    if (userIndex === -1) {
        alert("Username tidak ditemukan!");
        return;
    }

    users[userIndex].password = newPassword;

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Password berhasil diganti!");

    document.getElementById("forgotUsername").value = "";
    document.getElementById("newPassword").value = "";

    showPage(loginPage);

});

// =========================
// LOGOUT
// =========================

logoutBtn.addEventListener("click", () => {

    const confirmLogout =
        confirm("Yakin ingin logout?");

    if (!confirmLogout) return;

    sessionStorage.removeItem(
        "currentUser"
    );

    showPage(loginPage);

});

// =========================
// AUTO START
// =========================

window.addEventListener("load", () => {

    const loadingScreen =
        document.getElementById("loadingScreen");

    setTimeout(() => {

        if (loadingScreen) {
            loadingScreen.style.display = "none";
        }

    }, 1200);

    // Paksa login ulang setiap buka browser
    sessionStorage.removeItem("currentUser");

    showPage(loginPage);

});