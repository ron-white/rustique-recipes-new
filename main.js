//Select element function
const selectElement = function(element) {
	return document.querySelector(element);
};

let menuToggler = selectElement(".menu-toggle");
let body = selectElement("body");
let navList = selectElement(".nav-list");
let navLinks = document.querySelectorAll(".nav-link");

// Toggle menu
menuToggler.addEventListener("click", function() {
	body.classList.toggle("open");
});

// Close menu when clicking a nav link
navLinks.forEach(function(link) {
	link.addEventListener("click", function() {
		body.classList.remove("open");
	});
});

// Close menu when clicking outside (on the overlay)
document.addEventListener("click", function(event) {
	if (body.classList.contains("open") && 
		!event.target.closest(".nav") && 
		!event.target.closest(".menu-toggle")) {
		body.classList.remove("open");
	}
});

// Close menu on escape key
document.addEventListener("keydown", function(event) {
	if (event.key === "Escape" && body.classList.contains("open")) {
		body.classList.remove("open");
	}
});

// Scroll reveal
window.sr = ScrollReveal();

sr.reveal(".animate-left", {
	origin: "left",
	duration: 1000,
	distance: "25rem",
	delay: 300
});

sr.reveal(".animate-right", {
	origin: "right",
	duration: 1000,
	distance: "25rem",
	delay: 600
});

sr.reveal(".animate-top", {
	origin: "top",
	duration: 1000,
	distance: "25rem",
	delay: 600
});

sr.reveal(".animate-bottom", {
	origin: "bottom",
	duration: 1000,
	distance: "25rem",
	delay: 600
});
