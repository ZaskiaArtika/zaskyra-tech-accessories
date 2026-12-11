
function showPopup(
    message,
    type = "success",
    title = "",
    buttonText = "Mengerti",
    callback = null
) {
    let overlay = document.getElementById("zaskyra-popup");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "zaskyra-popup";
        overlay.className = "popup-overlay";

        overlay.innerHTML = `
            <div class="popup-box">
                <div class="popup-icon" id="popup-icon">✓</div>
                <h2 id="popup-title">Berhasil!</h2>
                <p id="popup-message"></p>
                <button class="popup-button" id="popup-button">
                    Mengerti
                </button>
            </div>
        `;

        document.body.appendChild(overlay);
    }

    const icons = {
        success: "✓",
        error: "✕",
        warning: "!",
        info: "i"
    };

    const titles = {
        success: "Berhasil!",
        error: "Gagal!",
        warning: "Perhatian!",
        info: "Informasi"
    };

    document.getElementById("popup-icon").textContent =
        icons[type] || "i";

    document.getElementById("popup-title").textContent =
        title || titles[type] || "Informasi";

    document.getElementById("popup-message").textContent = message;

    const button = document.getElementById("popup-button");
    button.textContent = buttonText;

    overlay.classList.add("active");

    button.onclick = function () {
        overlay.classList.remove("active");

        if (typeof callback === "function") {
            callback();
        }
    };
}
