// Ambil elemen password dan checkbox
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("show-password");

// Event listener untuk toggle password
showPassword.addEventListener("change", function () {
  if (this.checked) {
    passwordInput.type = "text";   // tampilkan password
  } else {
    passwordInput.type = "password"; // sembunyikan password
  }
});
