// =========================
// ELEMENT
// =========================

const riwayatContainer =
    document.getElementById(
        "riwayatContainer"
    );

const detailContainer =
    document.getElementById(
        "detailContainer"
    );

// =========================
// RENDER RIWAYAT
// =========================

function renderRiwayat() {

    if (!riwayatContainer) return;

    const riwayat =
        getRiwayat();

    riwayatContainer.innerHTML = "";

    if (riwayat.length === 0) {

        riwayatContainer.innerHTML = `
            <div class="riwayat-card">
                <h3>Belum Ada Setoran</h3>
                <p>
                    Data setoran akan muncul di sini.
                </p>
            </div>
        `;

        return;
    }

    riwayat.forEach(
        (item, index) => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "riwayat-card";

            card.innerHTML = `
                <h3>
                    ${item.berat} Kg
                </h3>

                <p>
                    ${item.jenis}
                </p>

                <p>
                    ${item.tanggal}
                </p>
            `;

            card.addEventListener(
                "click",
                () => {

                    showDetail(
                        item,
                        index
                    );

                }
            );

            riwayatContainer.appendChild(
                card
            );

        }
    );

}

// =========================
// DETAIL
// =========================

function showDetail(
    data,
    index
) {

    if (
        !detailContainer
    ) return;

    detailContainer.innerHTML = `

        <div class="detail-item">
            <strong>Nama :</strong>
            ${data.nama}
        </div>

        <div class="detail-item">
            <strong>Jenis Sampah :</strong>
            ${data.jenis}
        </div>

        <div class="detail-item">
            <strong>Berat :</strong>
            ${data.berat} Kg
        </div>

        <div class="detail-item">
            <strong>Tanggal :</strong>
            ${data.tanggal}
        </div>

        <div class="detail-item">
            <strong>Poin :</strong>
            ${data.poin}
        </div>

        <button
            class="delete-riwayat"
            onclick="hapusRiwayat(${index})"
        >
            Hapus Riwayat
        </button>

    `;

    if (
        typeof goToDetail ===
        "function"
    ) {

        goToDetail();

    } else {

        hideAllPages();

        document
            .getElementById(
                "detailPage"
            )
            .classList.add(
                "active"
            );

    }

}

// =========================
// HAPUS RIWAYAT
// =========================

function hapusRiwayat(
    index
) {

    const konfirmasi =
        confirm(
            "Yakin ingin menghapus riwayat ini?"
        );

    if (!konfirmasi) return;

    const deletedData =
        deleteRiwayat(
            index
        );

    if (
        !deletedData
    ) {

        alert(
            "Data tidak ditemukan."
        );

        return;

    }

    reduceSaldo(
        deletedData.poin
    );

    updateSaldo();

    renderRiwayat();

    alert(
        "Riwayat berhasil dihapus."
    );

    if (
        typeof goToRiwayat ===
        "function"
    ) {

        goToRiwayat();

    } else {

        hideAllPages();

        document
            .getElementById(
                "riwayatPage"
            )
            .classList.add(
                "active"
            );

    }

}

// =========================
// REFRESH SAAT HALAMAN
// DIBUKA
// =========================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderRiwayat();

    }
);

// =========================
// UTILITAS
// =========================

function getTotalPoinRiwayat() {

    const riwayat =
        getRiwayat();

    let total = 0;

    riwayat.forEach(
        item => {

            total +=
                Number(
                    item.poin
                );

        }
    );

    return total;

}

function getTotalBeratRiwayat() {

    const riwayat =
        getRiwayat();

    let total = 0;

    riwayat.forEach(
        item => {

            total +=
                Number(
                    item.berat
                );

        }
    );

    return total;

}

function getJumlahRiwayat() {

    return getRiwayat()
        .length;

}