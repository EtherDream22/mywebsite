(() => {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector("#nav-menu");
    const lightbox = document.querySelector("#lightbox");
    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxCaption = document.querySelector("#lightbox-caption");
    const galleryButtons = [...document.querySelectorAll(".gallery-open")];
    const closeButtons = document.querySelectorAll("[data-close-lightbox]");
    const prevButton = document.querySelector(".lightbox-prev");
    const nextButton = document.querySelector(".lightbox-next");
    let currentIndex = 0;
    let lastFocus = null;

    const closeMenu = () => {
        navToggle?.setAttribute("aria-expanded", "false");
        navMenu?.classList.remove("is-open");
    };

    navToggle?.addEventListener("click", () => {
        const open = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!open));
        navMenu?.classList.toggle("is-open", !open);
    });

    navMenu?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    const showPhoto = (index) => {
        currentIndex = (index + galleryButtons.length) % galleryButtons.length;
        const button = galleryButtons[currentIndex];
        lightboxImage.src = button.dataset.full;
        lightboxImage.alt = button.dataset.alt;
        lightboxCaption.textContent = button.dataset.caption;
    };

    const openLightbox = (index) => {
        lastFocus = document.activeElement;
        showPhoto(index);
        lightbox.hidden = false;
        document.body.classList.add("lightbox-open");
        lightbox.querySelector(".lightbox-close").focus();
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        document.body.classList.remove("lightbox-open");
        lastFocus?.focus();
    };

    galleryButtons.forEach((button, index) => {
        button.addEventListener("click", () => openLightbox(index));
    });

    closeButtons.forEach((button) => {
        button.addEventListener("click", closeLightbox);
    });

    prevButton?.addEventListener("click", () => showPhoto(currentIndex - 1));
    nextButton?.addEventListener("click", () => showPhoto(currentIndex + 1));

    document.addEventListener("keydown", (event) => {
        if (lightbox.hidden) {
            if (event.key === "Escape") closeMenu();
            return;
        }
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
        if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
        if (event.key === "Tab") {
            const focusable = [...lightbox.querySelectorAll("button")];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    const musicToggle = document.querySelector("#music-toggle");
    const musicPlayer = document.querySelector("#music-player");
    let youtubePlayer = null;
    let musicReady = false;
    let wantsMusic = false;

    const setMusicUi = (playing) => {
        musicToggle?.setAttribute("aria-pressed", String(playing));
        musicToggle?.setAttribute("aria-label", playing ? "Pause trumpets" : "Play trumpets");
        const full = musicToggle?.querySelector(".music-label-full");
        const short = musicToggle?.querySelector(".music-label-short");
        if (full) full.textContent = playing ? "Pause trumpets" : "Play trumpets";
        if (short) short.textContent = playing ? "Pause" : "Play";
        musicPlayer?.classList.toggle("is-playing", playing);
    };

    const startMusic = () => {
        wantsMusic = true;
        if (!musicReady || !youtubePlayer) return;
        youtubePlayer.unMute();
        youtubePlayer.setVolume(80);
        youtubePlayer.playVideo();
    };

    const stopMusic = () => {
        wantsMusic = false;
        youtubePlayer?.pauseVideo();
        setMusicUi(false);
    };

    musicToggle?.addEventListener("click", () => {
        if (musicToggle.getAttribute("aria-pressed") === "true") stopMusic();
        else startMusic();
    });

    window.onYouTubeIframeAPIReady = () => {
        youtubePlayer = new YT.Player("youtube-player", {
            videoId: "Hl1pGW0c3Fc",
            width: 240,
            height: 135,
            playerVars: {
                autoplay: 0,
                controls: 1,
                loop: 1,
                playlist: "Hl1pGW0c3Fc",
                modestbranding: 1,
                rel: 0,
                playsinline: 1
            },
            events: {
                onReady: () => {
                    musicReady = true;
                    if (wantsMusic) startMusic();
                },
                onStateChange: (event) => {
                    if (event.data === YT.PlayerState.PLAYING) setMusicUi(true);
                    if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
                        if (event.data === YT.PlayerState.ENDED) youtubePlayer.playVideo();
                        else setMusicUi(false);
                    }
                }
            }
        });
    };

    const youtubeApi = document.createElement("script");
    youtubeApi.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(youtubeApi);

    const revealItems = document.querySelectorAll(".section, .hero, .fact, .gallery figure");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("reveal");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        revealItems.forEach((item) => observer.observe(item));
    }
})();
