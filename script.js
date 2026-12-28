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

    const showGame = (name) => {
        const selected = name === "trivia" ? "trivia" : "flappy";
        document.querySelectorAll(".game-tab").forEach((tab) => {
            tab.setAttribute("aria-selected", String(tab.dataset.gameTab === selected));
        });
        document.querySelector("#flappy")?.toggleAttribute("hidden", selected !== "flappy");
        document.querySelector("#trivia")?.toggleAttribute("hidden", selected !== "trivia");
        if (selected === "flappy") window.dispatchEvent(new Event("resize"));
    };

    document.querySelectorAll("[data-game-tab]").forEach((control) => {
        control.addEventListener("click", () => showGame(control.dataset.gameTab));
    });

    if (location.hash === "#trivia" || location.hash === "#flappy") {
        showGame(location.hash.slice(1));
    }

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
    const siteAudio = document.querySelector("#site-audio");
    const themeToggle = document.querySelector("#theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    let currentLang = "es";
    let currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";

    const translations = {
        en: {
            title: "Steve is a Mexican · Taco Man",
            skip: "Skip to content",
            navLabel: "Primary",
            brand: "Steve is a Mexican",
            menu: "Menu",
            navAbout: "About",
            navFacts: "Fun Facts",
            navGallery: "Gallery",
            navShop: "Shop",
            navGame: "Flappy Taco",
            navTrivia: "Taco Trivia",
            gamesEyebrow: "Two ways to play with tacos",
            gamesTitle: "Games",
            gamesTabs: "Games",
            langLabel: "Language",
            darkMode: "Switch to dark mode",
            lightMode: "Switch to light mode",
            play: "Play trumpets",
            pause: "Pause trumpets",
            playShort: "Play",
            pauseShort: "Pause",
            heroEyebrow: "Taco Man presents",
            heroTitle: "Steve is a Mexican",
            tagline: "Celebrating Mexican culture, food, and stories with warmth, history, and a modern perspective.",
            seeGallery: "See the gallery",
            tacoTrivia: "Taco trivia",
            heroFlappy: "Flappy Taco",
            heroCaption: "The official portrait of a Tuesday night border run.",
            aboutEyebrow: "The man, the myth, the masa",
            aboutTitle: "About Steve",
            aboutBody: "Steve is exploring what Mexican heritage means today — from family traditions and food to local festivals and everyday life. This page shares a few fun facts and snapshots that highlight the pride and flavor of Mexican culture.",
            factsEyebrow: "Hold the salsa, pass the trivia",
            factsTitle: "Fun Facts",
            fact1Title: "Burrito meaning",
            fact1Body: "The word \"burrito\" translates to \"little donkey\" in Spanish, reflecting the bundle-like shape of the dish.",
            fact2Title: "World record taco",
            fact2Body: "The longest taco ever made measured 2,466 feet and was created in Mexico.",
            fact3Title: "Cultural pride",
            fact3Body: "Mexico is known for vibrant music, colorful festivals, and a rich culinary tradition that inspires people around the world.",
            fact4Title: "Chocolate roots",
            fact4Body: "Cacao was treasured in Mesoamerica long before chocolate bars existed. The word \"chocolate\" comes from Nahuatl.",
            fact5Title: "Día de Muertos",
            fact5Body: "Día de Muertos, the Day of the Dead, is recognized by UNESCO as Intangible Cultural Heritage of Humanity.",
            fact6Title: "Kitchen vocabulary",
            fact6Body: "Everyday words like tomato, chile, avocado, and chocolate traveled into English from Nahuatl, the language of the Aztecs.",
            galleryEyebrow: "Click a photo for the full taco experience",
            galleryTitle: "Gallery",
            captionBorder: "Delicious tacos are enjoyed during a quick Tuesday night border run.",
            captionTacoFace: "Tacos can strike when you are least expecting it.",
            captionOcean: "Steve packed a life vest, a blindfold, and absolutely no swimming lessons.",
            captionBorderBoat: "Steve takes the scenic route along the border.",
            altBorderBoat: "Steve driving a white speedboat, with the border wall behind him",
            shopEyebrow: "Tacos to take home",
            shopTitle: "Shop",
            shopPrice: "$8.00 + shipping",
            shopBody: "Double-sided acrylic keychain with a smiling taco on the front and steveisamexican.com on the back.",
            buy: "Buy",
            comingSoon: "Coming soon",
            altKeychain: "Acrylic keychain with a smiling taco on a green background",
            mugWhiteTitle: "Taco to the Face Mug – White",
            mugWhitePrice: "11 oz $12.00 · 15 oz $13.00 + shipping",
            mugWhiteBody: "A mug with the photo of the taco that shows up when you least expect it.",
            altMugWhite: "White mug printed with a taco flying into a man's face",
            mugBlackTitle: "Taco to the Face Mug – Black",
            mugBlackPrice: "11 oz $14.00 · 15 oz $15.00 + shipping",
            mugBlackBody: "The same taco photo, on a black mug.",
            altMugBlack: "Black mug printed with a taco flying into a man's face",
            mugMorphTitle: "Taco to the Face Color Morphing Mug",
            mugMorphPrice: "11 oz $16.00 + shipping",
            mugMorphBody: "An 11 oz mug. It is black and shows the design when you pour in a hot drink.",
            altMugMorph: "Color-changing mug that shows the taco photo when it is hot",
            swimTeeTitle: "Steve Goes for a Swim Tee",
            swimTeePrice: "$18.00 · 2XL $21.00 + shipping",
            swimTeeBody: "Athletic Heather, Black, and White. Sizes S–2XL.",
            altSwimTee: "Heather t-shirt printed with Steve in the ocean",
            gameEyebrow: "A taco in a hurry",
            gameTitle: "Flappy Taco",
            gameHint: "Tap, click, or press Space to fly the taco through the fence gaps.",
            gameCanvas: "Flappy Taco game",
            gameScore: "Score",
            gameBest: "Best",
            gamePlay: "Play",
            gameOver: "Game over",
            gameAgain: "Play again",
            triviaEyebrow: "Ten questions, no silverware",
            triviaTitle: "Taco trivia",
            triviaIntro: "See what you know about tacos, food, and Mexican culture.",
            triviaBest: "Best score",
            triviaPlay: "Start",
            triviaNext: "Next",
            triviaScore: "Taco Score",
            triviaAgain: "Play again",
            triviaRight: "Correct!",
            triviaWrong: "Not quite.",
            altTacoMan: "A man in a sombrero holding a taco and a plate of tacos beside a taco cart at the U.S.–Mexico border",
            altTacoFace: "A taco flying into a man's face on a decorated Mexican street with a Viva México mural",
            altOcean: "A blindfolded man smoking a cigarette in a purple life vest, waist-deep in the ocean, with wrapped white bricks on his shoulders, surrounded by masked armed men with Mexican flag patches.",
            footer: "Built with The Mexican.",
            musicCredit: "Soundtrack: original trumpet-and-guitar fiesta loop made for this page.",
            closePhoto: "Close photo",
            prevPhoto: "Previous photo",
            nextPhoto: "Next photo"
        },
        es: {
            title: "Steve es mexicano · Taco Man",
            skip: "Saltar al contenido",
            navLabel: "Principal",
            brand: "Steve es mexicano",
            menu: "Menú",
            navAbout: "Acerca de",
            navFacts: "Datos curiosos",
            navGallery: "Galería",
            navShop: "Tienda",
            navGame: "Flappy Taco",
            navTrivia: "Taco Trivia",
            gamesEyebrow: "Dos maneras de jugar con tacos",
            gamesTitle: "Juegos",
            gamesTabs: "Juegos",
            langLabel: "Idioma",
            darkMode: "Activar modo oscuro",
            lightMode: "Activar modo claro",
            play: "Tocar trompetas",
            pause: "Pausar trompetas",
            playShort: "Tocar",
            pauseShort: "Pausa",
            heroEyebrow: "Taco Man presenta",
            heroTitle: "Steve es mexicano",
            tagline: "Celebrando la cultura, la comida y las historias de México con calidez, historia y una mirada actual.",
            seeGallery: "Ver la galería",
            tacoTrivia: "Trivia taquera",
            heroFlappy: "Flappy Taco",
            heroCaption: "El retrato oficial de una escapada taquera de martes por la noche.",
            aboutEyebrow: "El hombre, el mito, la masa",
            aboutTitle: "Sobre Steve",
            aboutBody: "Steve está explorando lo que significa la herencia mexicana hoy: tradiciones familiares, comida, fiestas locales y la vida diaria. Esta página comparte datos curiosos e imágenes que muestran el orgullo y el sabor de la cultura mexicana.",
            factsEyebrow: "Pásame la salsa y la trivia",
            factsTitle: "Datos curiosos",
            fact1Title: "Qué significa burrito",
            fact1Body: "\"Burrito\" es el diminutivo de \"burro\", y el platillo se llama así por su forma de envoltorio.",
            fact2Title: "Taco de récord",
            fact2Body: "El taco más largo jamás hecho midió 2,466 pies y se preparó en México.",
            fact3Title: "Orgullo cultural",
            fact3Body: "México es conocido por su música vibrante, sus fiestas coloridas y una tradición culinaria que inspira a gente de todo el mundo.",
            fact4Title: "Raíces del chocolate",
            fact4Body: "El cacao era un tesoro en Mesoamérica mucho antes de las barras de chocolate. La palabra \"chocolate\" viene del náhuatl.",
            fact5Title: "Día de Muertos",
            fact5Body: "El Día de Muertos está reconocido por la UNESCO como Patrimonio Cultural Inmaterial de la Humanidad.",
            fact6Title: "Palabras de cocina",
            fact6Body: "Palabras de todos los días como tomate, chile, aguacate y chocolate llegaron al inglés desde el náhuatl, la lengua de los mexicas.",
            galleryEyebrow: "Haz clic en una foto para la experiencia taquera completa",
            galleryTitle: "Galería",
            captionBorder: "Los tacos se disfrutan en una escapada rápida de martes por la noche.",
            captionTacoFace: "Los tacos pueden atacar cuando menos te lo esperas.",
            captionOcean: "Steve empacó un chaleco salvavidas, una venda y cero clases de natación.",
            captionBorderBoat: "Steve toma la ruta panorámica por la frontera.",
            altBorderBoat: "Steve conduce una lancha rápida blanca, con el muro fronterizo detrás",
            shopEyebrow: "Tacos para llevar a casa",
            shopTitle: "Tienda",
            shopPrice: "$8.00 + envío",
            shopBody: "Llavero de acrílico de doble cara, con un taco sonriente al frente y steveisamexican.com atrás.",
            buy: "Comprar",
            comingSoon: "Próximamente",
            altKeychain: "Llavero de acrílico con un taco sonriente sobre un fondo verde",
            mugWhiteTitle: "Taza Taco to the Face – Blanca",
            mugWhitePrice: "11 oz $12.00 · 15 oz $13.00 + envío",
            mugWhiteBody: "Taza con la foto del taco que llega cuando menos te lo esperas.",
            altMugWhite: "Taza blanca con la foto de un taco volando hacia la cara de un hombre",
            mugBlackTitle: "Taza Taco to the Face – Negra",
            mugBlackPrice: "11 oz $14.00 · 15 oz $15.00 + envío",
            mugBlackBody: "La misma foto taquera, en una taza negra.",
            altMugBlack: "Taza negra con la foto de un taco volando hacia la cara de un hombre",
            mugMorphTitle: "Taza Taco to the Face que cambia de color",
            mugMorphPrice: "11 oz $16.00 + envío",
            mugMorphBody: "Taza de 11 oz. Es negra y muestra el diseño cuando le sirves una bebida caliente.",
            altMugMorph: "Taza que cambia de color y muestra la foto del taco cuando está caliente",
            swimTeeTitle: "Camiseta Steve Goes for a Swim",
            swimTeePrice: "$18.00 · 2XL $21.00 + envío",
            swimTeeBody: "Athletic Heather, negro y blanco. Tallas S–2XL.",
            altSwimTee: "Camiseta gris con la foto de Steve en el mar",
            gameEyebrow: "Un taco con prisa",
            gameTitle: "Flappy Taco",
            gameHint: "Toca, haz clic o pulsa Espacio para que el taco vuele entre los postes.",
            gameCanvas: "Juego Flappy Taco",
            gameScore: "Puntos",
            gameBest: "Mejor",
            gamePlay: "Jugar",
            gameOver: "Se acabó",
            gameAgain: "Jugar otra vez",
            triviaEyebrow: "Diez preguntas, cero cubiertos",
            triviaTitle: "Trivia taquera",
            triviaIntro: "Pon a prueba lo que sabes de tacos, comida y cultura mexicana.",
            triviaBest: "Mejor puntaje",
            triviaPlay: "Empezar",
            triviaNext: "Siguiente",
            triviaScore: "Puntaje taquero",
            triviaAgain: "Jugar otra vez",
            triviaRight: "¡Correcto!",
            triviaWrong: "Casi.",
            altTacoMan: "Un hombre con sombrero sostiene un taco y un plato de tacos junto a un puesto de tacos en la frontera entre Estados Unidos y México",
            altTacoFace: "Un taco vuela hacia la cara de un hombre en una calle mexicana decorada con un mural de Viva México",
            altOcean: "Un hombre vendado fuma un cigarro con un chaleco salvavidas morado, metido hasta la cintura en el mar, con paquetes blancos en los hombros, rodeado de hombres armados y enmascarados con parches de la bandera mexicana.",
            footer: "Hecho con The Mexican.",
            musicCredit: "Banda sonora: un loop original de trompeta y guitarra hecho para esta página.",
            closePhoto: "Cerrar foto",
            prevPhoto: "Foto anterior",
            nextPhoto: "Foto siguiente"
        }
    };

    const t = (key) => translations[currentLang][key];

    const setThemeUi = () => {
        const dark = currentTheme === "dark";
        document.documentElement.dataset.theme = currentTheme;
        themeToggle?.setAttribute("aria-pressed", String(dark));
        themeToggle?.setAttribute("aria-label", dark ? t("lightMode") : t("darkMode"));
        if (themeColor) themeColor.setAttribute("content", dark ? "#0b0c0e" : "#0f7a4a");
    };

    const setTheme = (theme, persist) => {
        currentTheme = theme === "dark" ? "dark" : "light";
        if (persist) localStorage.setItem("steve-theme", currentTheme);
        setThemeUi();
    };

    const setMusicUi = (playing) => {
        musicToggle?.setAttribute("aria-pressed", String(playing));
        musicToggle?.setAttribute("aria-label", playing ? t("pause") : t("play"));
        const full = musicToggle?.querySelector(".music-label-full");
        const short = musicToggle?.querySelector(".music-label-short");
        if (full) full.textContent = playing ? t("pause") : t("play");
        if (short) short.textContent = playing ? t("pauseShort") : t("playShort");
    };

    const applyLanguage = (lang) => {
        currentLang = lang === "es" ? "es" : "en";
        document.documentElement.lang = currentLang;
        document.title = t("title");
        document.querySelectorAll("[data-i18n]").forEach((node) => {
            node.textContent = t(node.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
            node.setAttribute("aria-label", t(node.dataset.i18nAria));
        });
        document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
            const value = t(node.dataset.i18nAlt);
            if (node.tagName === "IMG") node.alt = value;
            else node.dataset.alt = value;
        });
        document.querySelectorAll("[data-i18n-caption]").forEach((node) => {
            node.dataset.caption = t(node.dataset.i18nCaption);
        });
        document.querySelectorAll("[data-lang]").forEach((button) => {
            button.setAttribute("aria-pressed", String(button.dataset.lang === currentLang));
        });
        setMusicUi(Boolean(siteAudio && !siteAudio.paused));
        setThemeUi();
        if (!lightbox.hidden) showPhoto(currentIndex);
        localStorage.setItem("steve-lang", currentLang);
    };

    document.querySelectorAll("[data-lang]").forEach((button) => {
        button.addEventListener("click", () => applyLanguage(button.dataset.lang));
    });

    const startMusic = async () => {
        if (!siteAudio) return;
        siteAudio.volume = 0.85;
        try {
            await siteAudio.play();
            setMusicUi(true);
        } catch {
            setMusicUi(false);
        }
    };

    const stopMusic = () => {
        siteAudio?.pause();
        setMusicUi(false);
    };

    musicToggle?.addEventListener("click", () => {
        if (siteAudio && !siteAudio.paused) stopMusic();
        else startMusic();
    });

    themeToggle?.addEventListener("click", () => {
        setTheme(currentTheme === "dark" ? "light" : "dark", true);
    });

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
        if (localStorage.getItem("steve-theme")) return;
        setTheme(event.matches ? "dark" : "light", false);
    });

    const unlockMusic = (event) => {
        if (event.target?.closest?.("#music-toggle, #theme-toggle")) return;
        if (siteAudio?.paused) startMusic();
        window.removeEventListener("pointerdown", unlockMusic);
        window.removeEventListener("keydown", unlockMusic);
    };

    const tryAutoplay = () => startMusic();
    tryAutoplay();
    window.addEventListener("load", tryAutoplay);
    siteAudio?.addEventListener("canplay", tryAutoplay);
    window.addEventListener("pointerdown", unlockMusic);
    window.addEventListener("keydown", unlockMusic);
    setThemeUi();
    applyLanguage(localStorage.getItem("steve-lang") || "es");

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
