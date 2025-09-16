let listmenu = document.getElementById("listmenu");
let bars = document.getElementById("bars");
let xmark = document.getElementById("xmark");

listmenu.style.maxHeight = "0px";
xmark.style.display = "none"; // awalnya disembunyikan

function openMenu() {
  listmenu.style.maxHeight = "300px";
  bars.style.display = "none";
  xmark.style.display = "inline-block";
}

function closeMenu() {
  listmenu.style.maxHeight = "0px";
  xmark.style.display = "none";
  bars.style.display = "inline-block";
}

bars.addEventListener("click", openMenu);
xmark.addEventListener("click", closeMenu);

// Tutup menu otomatis saat klik link (khusus mobile)
document.querySelectorAll("#listmenu a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});
