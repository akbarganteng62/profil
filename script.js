// 🌟 Efek fade-in saat scroll
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.3,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// 🌐 Highlight menu aktif otomatis
const currentLocation = location.href;
const menuItems = document.querySelectorAll("nav ul li a");
menuItems.forEach(link => {
  if (link.href === currentLocation) {
    link.classList.add("active");
  }
});

// ✉️ Validasi form kontak sederhana
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !message) {
      alert("Harap isi semua kolom sebelum mengirim!");
      return;
    }

    alert("Pesan berhasil dikirim! Terima kasih, " + name + " 🙌");
    form.reset();
  });
}
