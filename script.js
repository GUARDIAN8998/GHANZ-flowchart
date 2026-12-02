
// Mengambil semua kotak flowchart
const flowNodes = document.querySelectorAll(".flow-node");

// Mengambil tempat penjelasan
const detailBox = document.getElementById("detailBox");

// Memeriksa setiap kotak ketika diklik
flowNodes.forEach(function(node) {

    node.addEventListener("click", function() {

        // Mengambil penjelasan dari kotak
        const detail = node.getAttribute("data-detail");

        // Mengubah isi kotak penjelasan
        if (detail && detailBox) {
            detailBox.innerHTML = `
                <h3>Penjelasan Langkah</h3>
                <p>${detail}</p>
            `;

            // Memberi efek sorotan
            detailBox.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        }

    });

});
