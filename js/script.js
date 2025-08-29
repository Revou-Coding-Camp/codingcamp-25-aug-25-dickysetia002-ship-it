// Function to show the custom modal (for form validation/success)
function showCustomModal(title, message) {
  const modal = document.getElementById("custom-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalCloseButton = document.getElementById("modal-close-button");

  // Pastikan semua elemen modal ditemukan sebelum mencoba memanipulasinya
  if (modal && modalTitle && modalMessage && modalCloseButton) {
    modalTitle.textContent = title; // Mengatur judul modal
    modalMessage.textContent = message; // Mengatur pesan modal
    modal.classList.add("show"); // Menampilkan modal dengan menambahkan kelas 'show'

    // Menambahkan event listener untuk tombol tutup modal
    modalCloseButton.onclick = () => {
      modal.classList.remove("show"); // Menyembunyikan modal saat tombol 'OK' diklik
    };

    // Menambahkan event listener untuk menutup modal jika overlay diklik
    modal.onclick = (event) => {
      if (event.target === modal) {
        // Hanya tutup jika area overlay yang diklik, bukan konten modal
        modal.classList.remove("show");
      }
    };
  } else {
    console.error("Custom modal elements not found."); // Log error jika elemen modal tidak ditemukan
  }
}

// Function to show the custom greet modal
function showGreetModal() {
  const greetModal = document.getElementById("greet-modal");
  const greetUsernameInput = document.getElementById("greet-username-input");
  const greetSubmitButton = document.getElementById("greet-submit-button");
  const userSpan = document.getElementById("user");
  const greetErrorMessageElement = document.getElementById(
    "greet-error-message"
  ); // Elemen pesan error baru

  // Pastikan semua elemen modal sapaan ditemukan sebelum mencoba memanipulasinya
  if (
    greetModal &&
    greetUsernameInput &&
    greetSubmitButton &&
    userSpan &&
    greetErrorMessageElement
  ) {
    greetModal.classList.add("show"); // Menampilkan modal sapaan
    greetUsernameInput.focus(); // Mengatur fokus pada input field nama

    // Menghapus pesan error yang mungkin ada sebelumnya
    greetErrorMessageElement.textContent = "";
    greetErrorMessageElement.classList.add("hidden");

    const handleGreetSubmit = () => {
      let username = greetUsernameInput.value.trim(); // Mengambil nama dari input

      // --- Validasi Nama di Modal Sapaan ---
      let isValidGreetName = true;
      let greetErrorMessage = "";

      if (username === "") {
        isValidGreetName = false;
        greetErrorMessage = "Nama tidak boleh kosong.";
      } else if (username.length > 10) {
        isValidGreetName = false;
        greetErrorMessage = "Nama tidak boleh lebih dari 10 karakter.";
      } else if (!/^[a-zA-Z0-9]*$/.test(username)) {
        // Regex: hanya huruf dan angka
        isValidGreetName = false;
        greetErrorMessage =
          "Nama hanya boleh mengandung huruf dan angka (tanpa karakter khusus).";
      }
      // --- Akhir Validasi Nama di Modal Sapaan ---

      if (!isValidGreetName) {
        greetErrorMessageElement.textContent = greetErrorMessage; // Tampilkan error di bawah input
        greetErrorMessageElement.classList.remove("hidden"); // Membuat pesan error terlihat
        return; // Hentikan proses jika validasi gagal
      }

      userSpan.textContent = username; // Menampilkan nama di elemen span dengan id 'user'
      greetModal.classList.remove("show"); // Menyembunyikan modal sapaan setelah nama dimasukkan

      // Menghapus event listener untuk mencegah pemanggilan berulang
      greetSubmitButton.removeEventListener("click", handleGreetSubmit);
      greetUsernameInput.removeEventListener("keypress", handleKeyPress);
    };

    const handleKeyPress = (event) => {
      if (event.key === "Enter") {
        // Jika tombol 'Enter' ditekan
        handleGreetSubmit(); // Panggil fungsi submit
      }
    };

    greetSubmitButton.addEventListener("click", handleGreetSubmit); // Event listener untuk klik tombol 'Lanjutkan'
    greetUsernameInput.addEventListener("keypress", handleKeyPress); // Event listener untuk tombol 'Enter' di input

    // Menambahkan event listener untuk menghilangkan pesan error saat pengguna mulai mengetik
    greetUsernameInput.addEventListener("input", () => {
      greetErrorMessageElement.classList.add("hidden");
    });
  } else {
    console.error("Greet modal elements not found."); // Log error jika elemen modal sapaan tidak ditemukan
  }
}

// Function to update the current time
function updateCurrentTime() {
  const currentTimeElement = document.getElementById("current-time");
  if (currentTimeElement) {
    const now = new Date(); // Mendapatkan objek tanggal dan waktu saat ini
    const options = {
      weekday: "long", // Nama hari lengkap
      year: "numeric", // Tahun dalam format angka
      month: "long", // Nama bulan lengkap
      day: "numeric", // Hari dalam format angka
      hour: "2-digit", // Jam dua digit
      minute: "2-digit", // Menit dua digit
      second: "2-digit", // Detik dua digit
      hour12: false, // Format 24 jam
    };
    // Memformat tanggal dan waktu ke bahasa Indonesia dan menampilkannya
    currentTimeElement.textContent = now.toLocaleDateString("id-ID", options);
  }
}

// Function to handle form submission and display results with validation
function handleContactFormSubmit(event) {
  event.preventDefault(); // Mencegah perilaku default submit form (reload halaman)

  // Mendapatkan elemen-elemen input dari form
  const nameInput = document.getElementById("name-input");
  const emailInput = document.getElementById("email-input");
  const subjectInput = document.getElementById("subject-input");
  const messageInput = document.getElementById("message-input");

  // Mendapatkan elemen-elemen untuk menampilkan hasil form
  const displayName = document.getElementById("display-name");
  const displayEmail = document.getElementById("display-email");
  const displaySubject = document.getElementById("display-subject");
  const displayMessage = document.getElementById("display-message");

  let isValid = true; // Flag untuk status validasi
  let errorMessage = ""; // String untuk mengumpulkan pesan error

  // Validasi Nama
  if (!nameInput || nameInput.value.trim() === "") {
    isValid = false;
    errorMessage += "Nama tidak boleh kosong.\n";
  } else if (nameInput.value.length > 10) {
    isValid = false;
    errorMessage += "Nama tidak boleh lebih dari 10 karakter.\n";
  } else if (!/^[a-zA-Z0-9]*$/.test(nameInput.value)) {
    // Regex: hanya huruf dan angka
    isValid = false;
    errorMessage +=
      "Nama hanya boleh mengandung huruf dan angka (tanpa karakter khusus).\n";
  }

  // Validasi Email
  if (!emailInput || emailInput.value.trim() === "") {
    isValid = false;
    errorMessage += "Email tidak boleh kosong.\n";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
    // Regex dasar untuk format email
    isValid = false;
    errorMessage += "Format email tidak valid.\n";
  }

  // Validasi Subjek
  if (!subjectInput || subjectInput.value.trim() === "") {
    isValid = false;
    errorMessage += "Subjek tidak boleh kosong.\n";
  }

  // Validasi Pesan
  if (!messageInput || messageInput.value.trim() === "") {
    isValid = false;
    errorMessage += "Pesan tidak boleh kosong.\n";
  }

  // Jika validasi gagal, tampilkan modal error dan hentikan fungsi
  if (!isValid) {
    showCustomModal(
      "Pesan Gagal",
      "Ada kesalahan pada formulir:\n" + errorMessage
    );
    return;
  }

  // Jika validasi berhasil, perbarui tampilan dengan nilai dari form
  if (displayName) displayName.textContent = nameInput.value;
  if (displayEmail) displayEmail.textContent = emailInput.value;
  if (displaySubject) displaySubject.textContent = subjectInput.value;
  if (displayMessage) displayMessage.textContent = messageInput.value;

  // Optional: Bersihkan form setelah pengiriman
  // if (nameInput) nameInput.value = '';
  // if (emailInput) emailInput.value = '';
  // if (subjectInput) subjectInput.value = '';
  // if (messageInput) messageInput.value = '';

  // Tampilkan modal sukses
  showCustomModal("Pesan Terkirim!", "Pesan Anda telah berhasil dikirim.");
}

// Event listener yang akan dijalankan ketika DOM sudah sepenuhnya dimuat
document.addEventListener("DOMContentLoaded", () => {
  // Tampilkan modal sapaan kustom terlebih dahulu
  showGreetModal();

  // Panggil fungsi updateCurrentTime untuk pertama kali dan atur interval
  updateCurrentTime();
  setInterval(updateCurrentTime, 1000); // Perbarui setiap detik

  // Tambahkan event listener untuk submit form kontak
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactFormSubmit);
  }
});
