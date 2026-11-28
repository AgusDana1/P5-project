// Navigasi & Interaksi Global Website TPTU
document.addEventListener("DOMContentLoaded", () => {
	// 1. Tombol Log Out / Sign In / Sign Up
	document.querySelectorAll("#btn2, .btn-logout").forEach((btn) => {
		btn.addEventListener("click", () => {
			window.location.href = "login.html";
		});
	});

	const signInBtn = document.querySelector("#linking-res #btn1");
	if (signInBtn) {
		signInBtn.addEventListener("click", () => {
			window.location.href = "login.html";
		});
	}

	const signUpBtn = document.querySelector("#linking-res #btn2");
	if (signUpBtn) {
		signUpBtn.addEventListener("click", () => {
			window.location.href = "regist.html";
		});
	}

	// 2. Mobile Hamburger Menu Toggle
	const menuRes = document.getElementById("menu-res");
	if (menuRes) {
		menuRes.addEventListener("click", (e) => {
			e.stopPropagation();
			menuRes.classList.toggle("open");
		});

		document.addEventListener("click", (e) => {
			if (!menuRes.contains(e.target)) {
				menuRes.classList.remove("open");
			}
		});
	}

	// 3. Active Navbar Link Highlight
	const currentPage = window.location.pathname.split("/").pop() || "LPTPTU.html";
	document.querySelectorAll("#linking .linking-menu").forEach((link) => {
		const href = link.getAttribute("href");
		if (href === currentPage) {
			link.classList.add("active");
		}
	});

	// 4. Navigasi Daftar Kelas (index.html)
	const kelasX = document.querySelector(".option-text");
	if (kelasX && !kelasX.id) {
		kelasX.addEventListener("click", (e) => {
			e.stopPropagation();
			window.location.href = "kelas.html";
		});
	}

	const kelasXI = document.getElementById("opsi2");
	if (kelasXI) {
		kelasXI.addEventListener("click", (e) => {
			e.stopPropagation();
			window.location.href = "kelas11.html";
		});
	}

	const kelasXII = document.getElementById("opsi3");
	if (kelasXII) {
		kelasXII.addEventListener("click", (e) => {
			e.stopPropagation();
			window.location.href = "kelas12.html";
		});
	}

	// Accordion toggle untuk mobile/touch pada index.html
	document.querySelectorAll(".x-tptu").forEach((card) => {
		card.addEventListener("click", () => {
			card.classList.toggle("open");
		});
	});

	// 5. Pencarian Siswa Real-time (kelas.html, kelas11.html, kelas12.html)
	const searchInput = document.getElementById("search-siswa");
	if (searchInput) {
		const studentCards = document.querySelectorAll(".container .kelas");
		searchInput.addEventListener("input", () => {
			const query = searchInput.value.toLowerCase().trim();
			studentCards.forEach((card) => {
				const text = card.textContent.toLowerCase();
				card.style.display = text.includes(query) ? "" : "none";
			});
		});
	}

	// 6. Scroll Reveal Animation
	const revealTargets = document.querySelectorAll(
		"#logo-ttl, #jumlah, #des-tptu, #tugas-tptu section, #pekerjaan > section, #foto-hal-tptu section, #hal4 .wrapper-kelas, .kartu-guru"
	);

	if (revealTargets.length > 0 && "IntersectionObserver" in window) {
		revealTargets.forEach((el, idx) => {
			el.classList.add("reveal");
			el.style.transitionDelay = `${(idx % 6) * 65}ms`;
		});

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("revealed");
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 }
		);

		revealTargets.forEach((el) => observer.observe(el));
	}

	// 7. Animated Stats Counter pada LPTPTU.html
	const statNumbers = document.querySelectorAll("#jumlah .header-in");
	if (statNumbers.length > 0 && "IntersectionObserver" in window) {
		const countObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					const el = entry.target;
					const target = parseInt(el.textContent.trim(), 10);
					if (isNaN(target)) return;

					let current = 0;
					const step = Math.max(1, Math.ceil(target / 30));
					const timer = setInterval(() => {
						current += step;
						if (current >= target) {
							el.textContent = target;
							clearInterval(timer);
						} else {
							el.textContent = current;
						}
					}, 25);
					countObserver.unobserve(el);
				});
			},
			{ threshold: 0.4 }
		);
		statNumbers.forEach((el) => countObserver.observe(el));
	}
});
