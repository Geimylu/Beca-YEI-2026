document.addEventListener("DOMContentLoaded", () => {
    // --- 1. CONTADORES ANIMADOS (LOS NÚMEROS QUE SUBEN) ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed > 0 ? target / speed : 1;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 50);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Detectar cuando la caja morada es visible para iniciar los números
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            startCounters();
        }
    }, { threshold: 0.5 });

    const purpleCard = document.querySelector('.purple-card');
    if (purpleCard) {
        observer.observe(purpleCard);
    }

    // --- 2. LÓGICA DEL MODAL (VER BASES) ---
    const modal = document.getElementById("modalBases");
    const closeBtn = document.querySelector(".close-modal");
    
    // Seleccionamos todos los botones que deben abrir las bases
    const openButtons = document.querySelectorAll("#btnBasesHero, #btnBasesNav, .btn-naranja");

    const openModal = (e) => {
        if (e) e.preventDefault();
        if (modal) {
            modal.style.display = "block";
            document.body.style.overflow = "hidden"; // Bloquea el scroll
        }
    };

    const closeModal = () => {
        if (modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto"; // Libera el scroll
        }
    };

    openButtons.forEach(btn => {
        btn.addEventListener("click", openModal);
    });

    if (closeBtn) closeBtn.onclick = closeModal;

    window.onclick = (event) => {
        if (event.target == modal) closeModal();
    };

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && modal.style.display === "block") {
            closeModal();
        }
    });

    // --- 3. MENÚ MÓVIL (TRES RAYITAS) ---
    const menuToggle = document.getElementById("menuToggle");
    const navWrapper = document.getElementById("navWrapper");
    const navItems = document.querySelectorAll(".nav-links a");

    if (menuToggle && navWrapper) {
        menuToggle.onclick = () => {
            navWrapper.classList.toggle("active");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        };
    }

    navItems.forEach(item => {
        item.onclick = () => {
            navWrapper.classList.remove("active");
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-times");
            }
        };
    });

    // --- 4. HEADER SCROLL (CAMBIO DE LOGO) Y BOTÓN VOLVER ARRIBA ---
    const header = document.getElementById("mainHeader");
    const logo = document.getElementById("navLogo");
    const backToTopBtn = document.getElementById("backToTop");

    window.onscroll = () => {
        if (window.scrollY > 100) {
            header.classList.add("scrolled");
            if (logo) logo.src = "assets/logos/logo-azul.png";
        } else {
            header.classList.remove("scrolled");
            if (logo) logo.src = "assets/logos/logo-blanco.png";
        }

        if (backToTopBtn) {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        }
    };

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});