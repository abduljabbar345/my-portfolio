// Mobile menu open / close
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu + highlight clicked navbar link
// (smooth scroll # links + CSS se khud hota hai)
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
// Contact form (Web3Forms): page reload kiye baghair bhejo,
// aur message chale jane ke baad saare boxes khaali kar do
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formStatus.textContent = "Sending...";

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(contactForm),
    });
    const result = await response.json();

    if (result.success) {
      contactForm.reset(); // <-- ye line name, email, message — sab khaali kar deti hai
      formStatus.textContent = "Message sent successfully. Thank you!";
    } else {
      formStatus.textContent = "Something went wrong. Please try again.";
    }
  } catch (error) {
    formStatus.textContent = "Something went wrong. Please try again.";
  }
});
