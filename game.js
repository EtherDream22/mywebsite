(() => {
    const canvas = document.querySelector("#taco-canvas");
    const gameRoot = document.querySelector("#taco-game");
    const playButton = document.querySelector("#taco-play");
    const againButton = document.querySelector("#taco-again");
    const startOverlay = document.querySelector("#taco-start");
    const overOverlay = document.querySelector("#taco-over");
    const scoreNode = document.querySelector("#taco-score");
    const bestNode = document.querySelector("#taco-best");
    const finalNode = document.querySelector("#taco-final");
    const bestFinalNode = document.querySelector("#taco-best-final");
    if (!canvas || !gameRoot) return;

    const ctx = canvas.getContext("2d");
    const BEST_KEY = "steve-taco-best";
    const GRAVITY = 1650;
    const FLAP = -390;
    const SPEED = 168;
    const WALL_W = 72;
    const GAP = 168;
    const SPACING = 230;

    let cssW = 360;
    let cssH = 500;
    let running = false;
    let playing = false;
    let raf = 0;
    let lastTime = 0;
    let score = 0;
    let best = Number(localStorage.getItem(BEST_KEY) || 0);
    let taco = { x: 92, y: 220, vy: 0, r: 18 };
    let walls = [];
    let cacti = [];
    let groundX = 0;

    const readBest = () => {
        best = Number(localStorage.getItem(BEST_KEY) || 0);
        bestNode.textContent = String(best);
        bestFinalNode.textContent = String(best);
    };

    const resize = () => {
        cssW = Math.max(260, Math.min(420, gameRoot.clientWidth || 360));
        cssH = Math.round(cssW * 1.38);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (!playing) {
            taco.x = cssW * 0.28;
            taco.y = cssH * 0.42;
        }
        draw();
    };

    const groundY = () => cssH - 46;

    const resetWorld = () => {
        score = 0;
        scoreNode.textContent = "0";
        taco = { x: cssW * 0.28, y: cssH * 0.46, vy: 0, r: Math.max(16, cssW * 0.048) };
        walls = [];
        cacti = [
            { x: cssW * 0.2, h: 54 },
            { x: cssW * 0.72, h: 38 }
        ];
        groundX = 0;
        spawnWall(cssW + 90);
        spawnWall(cssW + 90 + SPACING);
    };

    const spawnWall = (x) => {
        const top = cssH * 0.16;
        const bottom = Math.min(groundY() - GAP - 36, cssH * 0.52);
        const gapY = top + Math.random() * Math.max(20, bottom - top);
        walls.push({ x, gapY, passed: false });
    };

    const flap = () => {
        if (!playing) return;
        taco.vy = FLAP;
    };

    const hitWall = (wall) => {
        const left = wall.x;
        const right = wall.x + WALL_W;
        if (taco.x + taco.r < left || taco.x - taco.r > right) return false;
        return taco.y - taco.r < wall.gapY || taco.y + taco.r > wall.gapY + GAP;
    };

    const endGame = () => {
        playing = false;
        running = false;
        if (score > best) {
            best = score;
            localStorage.setItem(BEST_KEY, String(best));
        }
        readBest();
        finalNode.textContent = String(score);
        overOverlay.hidden = false;
        startOverlay.hidden = true;
    };

    const update = (dt) => {
        taco.vy += GRAVITY * dt;
        taco.y += taco.vy * dt;
        groundX = (groundX + SPEED * dt) % 28;

        cacti.forEach((cactus) => {
            cactus.x -= SPEED * 0.35 * dt;
            if (cactus.x < -30) cactus.x = cssW + 40;
        });

        walls.forEach((wall) => {
            wall.x -= SPEED * dt;
            if (!wall.passed && wall.x + WALL_W < taco.x - taco.r) {
                wall.passed = true;
                score += 1;
                scoreNode.textContent = String(score);
            }
        });
        walls = walls.filter((wall) => wall.x + WALL_W > -10);
        const last = walls[walls.length - 1];
        if (!last || last.x < cssW - SPACING) spawnWall((last ? last.x : cssW) + SPACING);

        if (taco.y + taco.r >= groundY() || taco.y - taco.r <= 0 || walls.some(hitWall)) {
            taco.y = Math.min(taco.y, groundY() - taco.r);
            endGame();
        }
    };

    const drawTaco = () => {
        const { x, y, r } = taco;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.max(-0.45, Math.min(0.7, taco.vy / 700)));
        ctx.scale(r / 22, r / 22);

        ctx.fillStyle = "#f4c14a";
        ctx.beginPath();
        ctx.moveTo(-22, 4);
        ctx.quadraticCurveTo(-20, -20, 0, -22);
        ctx.quadraticCurveTo(20, -20, 22, 4);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#fff4e4";
        ctx.beginPath();
        ctx.moveTo(-16, 3);
        ctx.quadraticCurveTo(-14, -12, 0, -13);
        ctx.quadraticCurveTo(14, -12, 16, 3);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#e8a317";
        ctx.beginPath();
        ctx.moveTo(-22, 4);
        ctx.quadraticCurveTo(0, 20, 22, 4);
        ctx.quadraticCurveTo(0, 10, -22, 4);
        ctx.fill();

        ctx.fillStyle = "#d7263d";
        ctx.beginPath();
        ctx.arc(-8, -2, 3.1, 0, Math.PI * 2);
        ctx.arc(8, -2, 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0f7a4a";
        ctx.beginPath();
        ctx.arc(0, -5, 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#2a140c";
        ctx.beginPath();
        ctx.arc(-6, 1, 1.7, 0, Math.PI * 2);
        ctx.arc(6, 1, 1.7, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#7a3b12";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(0, 3, 6, 0.2, Math.PI - 0.2);
        ctx.stroke();
        ctx.restore();
    };

    const drawWall = (wall) => {
        const drawPost = (y, h) => {
            if (h <= 0) return;
            const gradient = ctx.createLinearGradient(wall.x, 0, wall.x + WALL_W, 0);
            gradient.addColorStop(0, "#6d4c3d");
            gradient.addColorStop(0.45, "#c4b2a4");
            gradient.addColorStop(1, "#5c4033");
            ctx.fillStyle = gradient;
            ctx.fillRect(wall.x, y, WALL_W, h);
            ctx.fillStyle = "rgba(255,255,255,0.18)";
            for (let sx = wall.x + 8; sx < wall.x + WALL_W - 6; sx += 12) {
                ctx.fillRect(sx, y, 3, h);
            }
            ctx.fillStyle = "#3e2a22";
            ctx.fillRect(wall.x - 3, y === 0 ? wall.gapY - 10 : y, WALL_W + 6, 10);
        };
        drawPost(0, wall.gapY);
        drawPost(wall.gapY + GAP, groundY() - (wall.gapY + GAP));
    };

    const drawCactus = (cactus) => {
        const base = groundY();
        ctx.fillStyle = "#2f7d4a";
        ctx.fillRect(cactus.x, base - cactus.h, 10, cactus.h);
        ctx.fillRect(cactus.x - 8, base - cactus.h * 0.62, 8, 7);
        ctx.fillRect(cactus.x - 8, base - cactus.h * 0.62 - 12, 7, 14);
        ctx.fillRect(cactus.x + 10, base - cactus.h * 0.48, 8, 7);
        ctx.fillRect(cactus.x + 12, base - cactus.h * 0.48 - 10, 7, 12);
    };

    const draw = () => {
        const sky = ctx.createLinearGradient(0, 0, 0, cssH);
        sky.addColorStop(0, "#7ec8e3");
        sky.addColorStop(0.62, "#f6d48a");
        sky.addColorStop(1, "#e7b15a");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cssW, cssH);

        ctx.fillStyle = "#ffe08a";
        ctx.beginPath();
        ctx.arc(cssW - 58, 62, 28, 0, Math.PI * 2);
        ctx.fill();

        cacti.forEach(drawCactus);
        walls.forEach(drawWall);

        ctx.fillStyle = "#d7a15a";
        ctx.fillRect(0, groundY(), cssW, cssH - groundY());
        ctx.fillStyle = "#c4893e";
        for (let x = -groundX; x < cssW; x += 28) {
            ctx.fillRect(x, groundY() + 10, 14, 4);
        }

        drawTaco();
    };

    const loop = (now) => {
        if (!running) return;
        const dt = Math.min(0.033, (now - lastTime) / 1000 || 0.016);
        lastTime = now;
        if (playing) update(dt);
        draw();
        if (running) raf = requestAnimationFrame(loop);
    };

    const startGame = () => {
        resize();
        resetWorld();
        playing = true;
        running = true;
        startOverlay.hidden = true;
        overOverlay.hidden = true;
        canvas.focus();
        lastTime = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
    };

    const gameFocused = () => {
        const active = document.activeElement;
        return playing || active === canvas || gameRoot.contains(active);
    };

    playButton?.addEventListener("click", startGame);
    againButton?.addEventListener("click", startGame);

    canvas.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        canvas.focus();
        flap();
    });

    window.addEventListener("keydown", (event) => {
        if (event.code !== "Space" || !gameFocused()) return;
        event.preventDefault();
        if (!playing && !overOverlay.hidden) return;
        if (!playing && !startOverlay.hidden) {
            startGame();
            return;
        }
        flap();
    });

    window.addEventListener("resize", resize);
    readBest();
    resize();
})();
