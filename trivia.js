(() => {
    const startPanel = document.querySelector("#trivia-start");
    const quizPanel = document.querySelector("#trivia-quiz");
    const resultPanel = document.querySelector("#trivia-result");
    const playButton = document.querySelector("#trivia-play");
    const nextButton = document.querySelector("#trivia-next");
    const againButton = document.querySelector("#trivia-again");
    const questionNode = document.querySelector("#trivia-question");
    const answersNode = document.querySelector("#trivia-answers");
    const feedbackNode = document.querySelector("#trivia-feedback");
    const progressNode = document.querySelector("#trivia-progress");
    const tacosNode = document.querySelector("#trivia-tacos");
    const rankNode = document.querySelector("#trivia-rank");
    const finalNode = document.querySelector("#trivia-final");
    const bestNode = document.querySelector("#trivia-best");
    const bestFinalNode = document.querySelector("#trivia-best-final");
    if (!startPanel || !quizPanel) return;

    const BEST_KEY = "steve-trivia-best";
    const questions = [
        {
            es: {
                q: "¿Qué significa \"burrito\" en español?",
                a: ["Perrito", "Burrito, el diminutivo de burro", "Tortillita", "Frijolito"],
                fact: "\"Burrito\" es el diminutivo de \"burro\"."
            },
            en: {
                q: "What does \"burrito\" mean in Spanish?",
                a: ["Little dog", "Little donkey, from \"burro\"", "Little tortilla", "Little bean"],
                fact: "\"Burrito\" is the diminutive of \"burro,\" or donkey."
            },
            correct: 1
        },
        {
            es: {
                q: "¿De qué lengua vienen las palabras chocolate, tomate y aguacate?",
                a: ["Del náhuatl", "Del latín", "Del francés", "Del quechua"],
                fact: "Chocolate, tomate y aguacate llegaron al español desde el náhuatl."
            },
            en: {
                q: "Which language gave Spanish the words chocolate, tomate, and aguacate?",
                a: ["Nahuatl", "Latin", "French", "Quechua"],
                fact: "Chocolate, tomato, and avocado came into Spanish from Nahuatl."
            },
            correct: 0
        },
        {
            es: {
                q: "¿Cuál es el ingrediente principal del guacamole?",
                a: ["Mango", "Aguacate", "Pepino", "Papa"],
                fact: "El guacamole se hace principalmente con aguacate."
            },
            en: {
                q: "What is the main ingredient in guacamole?",
                a: ["Mango", "Avocado", "Cucumber", "Potato"],
                fact: "Guacamole is made mainly from avocado."
            },
            correct: 1
        },
        {
            es: {
                q: "¿Qué celebración mexicana reconoce la UNESCO como Patrimonio Cultural Inmaterial?",
                a: ["El Super Bowl", "El Día de Muertos", "El Oktoberfest", "El Año Nuevo chino"],
                fact: "La UNESCO reconoce el Día de Muertos como Patrimonio Cultural Inmaterial de la Humanidad."
            },
            en: {
                q: "Which Mexican celebration is recognized by UNESCO as Intangible Cultural Heritage?",
                a: ["The Super Bowl", "Día de Muertos", "Oktoberfest", "Chinese New Year"],
                fact: "UNESCO recognizes Día de Muertos as Intangible Cultural Heritage of Humanity."
            },
            correct: 1
        },
        {
            es: {
                q: "¿Qué ciudad mexica estaba donde hoy está la Ciudad de México?",
                a: ["Tenochtitlan", "Chichen Itzá", "Tulum", "Palenque"],
                fact: "Tenochtitlan fue la capital mexica y estaba en el sitio de la actual Ciudad de México."
            },
            en: {
                q: "Which Mexica city stood where Mexico City is today?",
                a: ["Tenochtitlan", "Chichen Itza", "Tulum", "Palenque"],
                fact: "Tenochtitlan was the Mexica capital, on the site of today's Mexico City."
            },
            correct: 0
        },
        {
            es: {
                q: "¿De qué planta se hace el tequila?",
                a: ["Caña de azúcar", "Agave azul", "Maíz", "Cacao"],
                fact: "El tequila se elabora con agave azul."
            },
            en: {
                q: "Which plant is tequila made from?",
                a: ["Sugar cane", "Blue agave", "Corn", "Cacao"],
                fact: "Tequila is made from blue agave."
            },
            correct: 1
        },
        {
            es: {
                q: "¿Qué batalla se conmemora el 5 de mayo?",
                a: ["La batalla de Puebla", "La batalla de Hastings", "La batalla de Yorktown", "La batalla de Waterloo"],
                fact: "El 5 de mayo conmemora la batalla de Puebla de 1862."
            },
            en: {
                q: "Which battle is commemorated on May 5?",
                a: ["The Battle of Puebla", "The Battle of Hastings", "The Battle of Yorktown", "The Battle of Waterloo"],
                fact: "Cinco de Mayo commemorates the 1862 Battle of Puebla."
            },
            correct: 0
        },
        {
            es: {
                q: "¿Cuál es la moneda de México?",
                a: ["El dólar", "El peso", "El euro", "El quetzal"],
                fact: "La moneda oficial de México es el peso."
            },
            en: {
                q: "What is Mexico's currency?",
                a: ["The dollar", "The peso", "The euro", "The quetzal"],
                fact: "Mexico's official currency is the peso."
            },
            correct: 1
        },
        {
            es: {
                q: "¿En qué estado mexicano está Chichén Itzá?",
                a: ["Jalisco", "Yucatán", "Sonora", "Chihuahua"],
                fact: "Chichén Itzá está en Yucatán."
            },
            en: {
                q: "In which Mexican state is Chichen Itza?",
                a: ["Jalisco", "Yucatan", "Sonora", "Chihuahua"],
                fact: "Chichen Itza is in Yucatan."
            },
            correct: 1
        },
        {
            es: {
                q: "¿Qué país es el origen de la vainilla cultivada?",
                a: ["México", "Suiza", "Japón", "Canadá"],
                fact: "La vainilla es originaria de México, donde se cultivaba mucho antes de llegar a Europa."
            },
            en: {
                q: "Which country is the origin of cultivated vanilla?",
                a: ["Mexico", "Switzerland", "Japan", "Canada"],
                fact: "Vanilla is native to Mexico, where it was grown long before it reached Europe."
            },
            correct: 0
        }
    ];

    let order = [];
    let answerOrder = [];
    let index = 0;
    let score = 0;
    let answered = false;
    let best = Number(localStorage.getItem(BEST_KEY) || 0);

    const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
    const copy = () => ({
        right: lang() === "en" ? "Correct!" : "¡Correcto!",
        wrong: lang() === "en" ? "Not quite." : "Casi.",
        ranks: lang() === "en"
            ? ["Taco Rookie", "Taquero in Training", "Taco Master", "The Taco King"]
            : ["Taco Novato", "Taquero en Entrenamiento", "Maestro Taquero", "El Rey del Taco"],
        final: (value) => lang() === "en" ? `${value} out of 10` : `${value} de 10`
    });

    const shuffle = (items) => {
        const copyItems = [...items];
        for (let i = copyItems.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copyItems[i], copyItems[j]] = [copyItems[j], copyItems[i]];
        }
        return copyItems;
    };

    const rankFor = (value) => {
        const ranks = copy().ranks;
        if (value <= 3) return ranks[0];
        if (value <= 6) return ranks[1];
        if (value <= 9) return ranks[2];
        return ranks[3];
    };

    const showBest = () => {
        best = Number(localStorage.getItem(BEST_KEY) || 0);
        bestNode.textContent = String(best);
        bestFinalNode.textContent = String(best);
    };

    const current = () => questions[order[index]];

    const renderQuestion = () => {
        const item = current();
        const text = item[lang()];
        progressNode.textContent = `${index + 1}/10`;
        questionNode.textContent = text.q;
        answersNode.replaceChildren();
        answerOrder.forEach((answerIndex) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = text.a[answerIndex];
            button.dataset.answer = String(answerIndex);
            button.addEventListener("click", () => choose(answerIndex, button));
            answersNode.append(button);
        });
        feedbackNode.hidden = true;
        nextButton.hidden = true;
        answered = false;
        answersNode.querySelector("button")?.focus();
    };

    const choose = (answerIndex, button) => {
        if (answered) return;
        answered = true;
        const item = current();
        const right = answerIndex === item.correct;
        if (right) score += 1;
        [...answersNode.querySelectorAll("button")].forEach((choice) => {
            choice.disabled = true;
            const value = Number(choice.dataset.answer);
            if (value === item.correct) choice.classList.add("is-right");
            else if (choice === button) choice.classList.add("is-wrong");
        });
        const text = copy();
        feedbackNode.hidden = false;
        feedbackNode.classList.toggle("is-right", right);
        feedbackNode.classList.toggle("is-wrong", !right);
        feedbackNode.textContent = `${right ? text.right : text.wrong} ${item[lang()].fact}`;
        nextButton.hidden = false;
        nextButton.focus();
    };

    const showResult = () => {
        quizPanel.hidden = true;
        resultPanel.hidden = false;
        if (score > best) {
            best = score;
            localStorage.setItem(BEST_KEY, String(best));
        }
        showBest();
        tacosNode.replaceChildren();
        for (let i = 0; i < 10; i += 1) {
            const taco = document.createElement("span");
            taco.textContent = "🌮";
            if (i < score) taco.classList.add("is-won");
            tacosNode.append(taco);
        }
        tacosNode.setAttribute("aria-label", copy().final(score));
        rankNode.textContent = rankFor(score);
        finalNode.textContent = copy().final(score);
        againButton.focus();
    };

    const start = () => {
        order = shuffle(questions.map((_, i) => i));
        index = 0;
        score = 0;
        answerOrder = shuffle([0, 1, 2, 3]);
        startPanel.hidden = true;
        resultPanel.hidden = true;
        quizPanel.hidden = false;
        renderQuestion();
    };

    const next = () => {
        if (!answered) return;
        if (index === order.length - 1) {
            showResult();
            return;
        }
        index += 1;
        answerOrder = shuffle([0, 1, 2, 3]);
        renderQuestion();
    };

    const refreshLanguage = () => {
        showBest();
        if (!quizPanel.hidden && order.length) {
            const item = current();
            const text = item[lang()];
            questionNode.textContent = text.q;
            [...answersNode.querySelectorAll("button")].forEach((button) => {
                button.textContent = text.a[Number(button.dataset.answer)];
            });
            if (answered) {
                const chosen = answersNode.querySelector(".is-wrong, .is-right");
                const right = !answersNode.querySelector(".is-wrong");
                const labels = copy();
                feedbackNode.textContent = `${right ? labels.right : labels.wrong} ${text.fact}`;
            }
        }
        if (!resultPanel.hidden) {
            rankNode.textContent = rankFor(score);
            finalNode.textContent = copy().final(score);
            tacosNode.setAttribute("aria-label", copy().final(score));
        }
    };

    playButton?.addEventListener("click", start);
    againButton?.addEventListener("click", start);
    nextButton?.addEventListener("click", next);
    document.querySelectorAll("[data-lang]").forEach((button) => {
        button.addEventListener("click", refreshLanguage);
    });
    showBest();
})();
