// Mengisi elemen tahun secara otomatis dengan tahun saat ini,
// agar tidak perlu diperbarui manual.
document.getElementById("year-about").textContent = new Date().getFullYear();


// Mengambil elemen form dan daftar review untuk digunakan nanti.
const form = document.getElementById("review-form");
const list = document.getElementById("review-list");


// Event ketika form disubmit:
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const comment = document.getElementById("comment").value.trim();

  // Validasi dasar agar tidak ada input kosong
  if (name !== "" && comment !== "") {
    // Membuat satu blok ulasan baru
    const item = document.createElement("div");
    item.className = "review-item";

    // Struktur konten ulasan (nama + komentar)
    item.innerHTML = `
      <h4>${name}</h4>
      <p>${comment}</p>
    `;

    // Menambahkan review baru ke paling atas daftar
    list.prepend(item);

    // Mengosongkan form untuk input berikutnya
    form.reset();
  }
});
