// =========================
// PAGE HELPER
// =========================

function hideAllPages() {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });
}

function showPage(page) {
    if (!page) return;
    hideAllPages();
    page.classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {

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
    // NAVIGATION
    // =========================
    if (goSignup) goSignup.addEventListener("click", () => showPage(signupPage));
    if (goLogin) goLogin.addEventListener("click", () => showPage(loginPage));
    if (goForgotPassword) goForgotPassword.addEventListener("click", () => showPage(forgotPage));
    if (backToLogin) backToLogin.addEventListener("click", () => showPage(loginPage));

    // =========================
    // SIGN UP
    // =========================
    if (signupBtn) {
        signupBtn.addEventListener("click", () => {
            const usernameInput = document.getElementById("signupUsername");
            const passwordInput = document.getElementById("signupPassword");
            const confirmInput = document.getElementById("signupConfirmPassword");

            const username = usernameInput ? usernameInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";
            const confirmPassword = confirmInput ? confirmInput.value : "";

            if (!username || !password || !confirmPassword) {
                alert("Semua data wajib diisi!");
                return;
            }

            if (password !== confirmPassword) {
                alert("Konfirmasi password tidak cocok!");
                return;
            }

            let users = getUsers();
            const userExists = users.some(user => user.username === username);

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

            saveUsers(users);

            alert("Akun berhasil dibuat!");

            if (usernameInput) usernameInput.value = "";
            if (passwordInput) passwordInput.value = "";
            if (confirmInput) confirmInput.value = "";

            showPage(loginPage);
        });
    }

    // =========================
    // LOGIN
    // =========================
    if (loginBtn) {
        loginBtn.addEventListener("click", () => {
            const usernameInput = document.getElementById("loginUsername");
            const passwordInput = document.getElementById("loginPassword");

            const username = usernameInput ? usernameInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";

            let users = getUsers();
            const user = users.find(u => u.username === username && u.password === password);

            if (!user) {
                alert("Username atau password salah!");
                return;
            }

            sessionStorage.setItem("currentUser", username);

            const displayUsername = document.getElementById("displayUsername");
            if (displayUsername) {
                displayUsername.textContent = username;
            }

            if (usernameInput) usernameInput.value = "";
            if (passwordInput) passwordInput.value = "";

            showPage(dashboardPage);

            if (typeof updateSaldo === "function") updateSaldo();
            if (typeof renderRiwayat === "function") renderRiwayat();
        });
    }

    // =========================
    // RESET PASSWORD
    // =========================
    if (resetPasswordBtn) {
        resetPasswordBtn.addEventListener("click", () => {
            const usernameInput = document.getElementById("forgotUsername");
            const newPasswordInput = document.getElementById("newPassword");

            const username = usernameInput ? usernameInput.value.trim() : "";
            const newPassword = newPasswordInput ? newPasswordInput.value : "";

            if (!username || !newPassword) {
                alert("Lengkapi data!");
                return;
            }

            let users = getUsers();
            const userIndex = users.findIndex(user => user.username === username);

            if (userIndex === -1) {
                alert("Username tidak ditemukan!");
                return;
            }

            users[userIndex].password = newPassword;
            saveUsers(users);

            alert("Password berhasil diganti!");

            if (usernameInput) usernameInput.value = "";
            if (newPasswordInput) newPasswordInput.value = "";

            showPage(loginPage);
        });
    }

    // =========================
    // LOGOUT
    // =========================
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            const confirmLogout = confirm("Yakin ingin logout?");
            if (!confirmLogout) return;

            sessionStorage.removeItem("currentUser");
            showPage(loginPage);
        });
    }

});

// =========================
// AUTO START
// =========================
window.addEventListener("load", () => {
    const loadingScreen = document.getElementById("loadingScreen");
    const loginPage = document.getElementById("loginPage");

    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.display = "none";
        }
    }, 1200);

    // Paksa login ulang setiap buka browser
    sessionStorage.removeItem("currentUser");
    showPage(loginPage);
});