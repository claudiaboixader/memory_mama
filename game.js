// game.js

const PLAY_DURATION_MS = 8000; // 10 segons per fragment
const MIN_PAIRS = 8;  
const MAX_PAIRS = 18;

const TEAM_STYLES = {
    red: {
        border: "border-red-500",
        bgCard: "bg-red-600 border-red-300 text-white",
        bgBadge: "bg-red-500/20",
        ring: "ring-4 ring-red-500/50"
    },
    blue: {
        border: "border-sky-500",
        bgCard: "bg-sky-600 border-sky-300 text-white",
        bgBadge: "bg-sky-500/20",
        ring: "ring-4 ring-sky-500/50"
    },
    emerald: {
        border: "border-emerald-500",
        bgCard: "bg-emerald-600 border-emerald-300 text-white",
        bgBadge: "bg-emerald-500/20",
        ring: "ring-4 ring-emerald-500/50"
    },
    amber: {
        border: "border-amber-400",
        bgCard: "bg-amber-400 border-amber-200 text-slate-950",
        bgBadge: "bg-amber-500/20",
        ring: "ring-4 ring-amber-400/50"
    }
};

let state = {
    teams: [
        { name: "Equip Vermell", color: "red", score: 0 },
        { name: "Equip Blau", color: "blue", score: 0 }
    ],
    currentTurn: 0,
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    totalPairs: 8,
    isBoardLocked: false,
    currentAudio: null,
    audioTimeout: null,
    progressInterval: null,
    onAudioEndCallback: null
};

// Omplir el selector de categories quan carregui el DOM
document.addEventListener("DOMContentLoaded", () => {
    populateCategorySelect();
});

function settleCardVisualAfterAudio(index) {
    const liftEl = document.getElementById(`card-lift-${index}`);
    const speakerEl = document.getElementById(`card-speaker-${index}`);
    if (liftEl) liftEl.classList.remove("is-lifted");
    if (speakerEl) speakerEl.classList.remove("animate-bounce");
}

function handleCardClick(index) {
    const card = state.cards[index];

    // Ignorar si la carta ja està encertada o ja està girada en el torn actual
    if (
        card.matchedBy !== null ||
        state.flippedCards.some(c => c.index === index)
    ) {
        return;
    }

    // Si ja hi ha 2 cartes girades en aquest torn i s'està resolent el resultat, evitem clics extres
    if (state.isBoardLocked && state.flippedCards.length >= 2) {
        return;
    }

    // Si hi havia una carta sonant ara mateix (primera carta del torn), tallem l'àudio
    // i deixem aquesta primera carta girada a distància normal per passar a la segona
    if (state.flippedCards.length === 1 && state.currentAudio) {
        const firstIndex = state.flippedCards[0].index;
        stopAudioOnly();
        settleCardVisualAfterAudio(firstIndex);
    }

    const liftEl = document.getElementById(`card-lift-${index}`);
    const innerEl = document.getElementById(`card-inner-${index}`);
    const speakerEl = document.getElementById(`card-speaker-${index}`);

    // 1. En prémer: sobresurt i es gira mostrant la cara lila amb altaveu/música
    liftEl.classList.add("is-lifted");
    innerEl.classList.add("is-flipped");
    speakerEl.classList.add("animate-bounce");

    state.flippedCards.push({ index, card });

    // Comprovació immediata en clicar la segona casella
    if (state.flippedCards.length === 2) {
        const [first, second] = state.flippedCards;
        if (first.card.id === second.card.id) {
            const activeTeam = state.teams[state.currentTurn];
            const style = TEAM_STYLES[activeTeam.color];

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 110,
                    spread: 360,
                    startVelocity: 38,
                    ticks: 110,
                    origin: { x: 0.5, y: 0.5 }
                });
            }
            if (typeof triggerBoardFlash === "function") triggerBoardFlash(style.border);
            if (typeof showResultBanner === "function") {
                showResultBanner(`✨ PARELLA! +1 per ${activeTeam.name}`, "bg-slate-900/95 border-amber-400 text-amber-300");
            }
        }
    }

    state.isBoardLocked = true;

    playSongSnippet(card, () => {
        // 2. En acabar els 8s: torna a distància normal mantenint-se girada
        settleCardVisualAfterAudio(index);

        if (state.flippedCards.length === 1) {
            state.isBoardLocked = false;
        } else if (state.flippedCards.length === 2) {
            checkForMatch();
        }
    });
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function populateCategorySelect() {
    const select = document.getElementById("inputCategory");
    if (!select || typeof SONG_CATEGORIES === "undefined") return;

    select.innerHTML = "";
    Object.entries(SONG_CATEGORIES).forEach(([key, cat]) => {
        const count = Array.isArray(cat.songs) ? cat.songs.length : 0;
        const option = document.createElement("option");
        option.value = key;
        option.textContent = `${cat.label} (${count} cançons)`;
        select.appendChild(option);
    });

    // Cada vegada que es canvia de categoria, recalculen les opcions de parelles
    select.onchange = updatePairCountOptions;
    updatePairCountOptions();
}

function openSetupModal() {
    stopAudioOnly();
    updatePairCountOptions();
    document.getElementById("winnerOverlay").classList.add("hidden");
    document.getElementById("setupOverlay").classList.remove("hidden");
}

function pickTwoRandomStarts(song) {
    // Accepta 'starts' o 'snippets' per si en algun tema fas servir l'altre nom
    const list = Array.isArray(song.starts) && song.starts.length >= 2
        ? song.starts
        : (Array.isArray(song.snippets) && song.snippets.length >= 2 ? song.snippets : null);

    // Si per algun motiu no hi ha almenys 2 números, fem servir valors de seguretat
    if (!list) {
        return [5, 30];
    }

    // Barreja la llista i agafa els dos primers (sempre diferents)
    const shuffled = shuffleArray(list);
    return [shuffled[0], shuffled[1]];
}

function getAvailablePairOptions(songCount) {
    const cappedMax = Math.min(songCount, MAX_PAIRS);
    if (cappedMax < MIN_PAIRS) return [];

    const presets = [3, 4, 6, 8, 10, 12, 15, 20];
    const options = presets.filter(n => n >= MIN_PAIRS && n <= cappedMax);

    if (!options.includes(cappedMax)) {
        options.push(cappedMax);
    }

    return options.sort((a, b) => a - b);
}

function updatePairCountOptions() {
    const categorySelect = document.getElementById("inputCategory");
    const pairSelect = document.getElementById("inputPairCount");
    if (!categorySelect || !pairSelect || typeof SONG_CATEGORIES === "undefined") return;

    const categoryKey = categorySelect.value;
    const categoryData = SONG_CATEGORIES[categoryKey];
    const songs = categoryData && Array.isArray(categoryData.songs) ? categoryData.songs : [];
    const availableCounts = getAvailablePairOptions(songs.length);

    pairSelect.innerHTML = "";

    if (availableCounts.length === 0) {
        const opt = document.createElement("option");
        opt.value = "0";
        opt.textContent = "Calen almenys 2 cançons en aquesta categoria";
        pairSelect.appendChild(opt);
        pairSelect.disabled = true;
        return;
    }

    pairSelect.disabled = false;

    availableCounts.forEach((count, idx) => {
        const opt = document.createElement("option");
        opt.value = String(count);
        opt.textContent = `${count} parelles (${count * 2} cartes)`;
        // Per defecte triem una opció intermèdia (p. ex. 8 o la que més s'hi acosti)
        if (count === 8 || (idx === availableCounts.length - 1 && !availableCounts.includes(8))) {
            opt.selected = true;
        }
        pairSelect.appendChild(opt);
    });
}

function startNewGame() {
    const t1Name = document.getElementById("inputTeam1Name").value.trim() || "Equip 1";
    const t1Color = document.getElementById("inputTeam1Color").value;
    const t2Name = document.getElementById("inputTeam2Name").value.trim() || "Equip 2";
    const t2Color = document.getElementById("inputTeam2Color").value;
    const requestedPairs = parseInt(document.getElementById("inputPairCount").value, 10);

    const finalT2Color = (t1Color === t2Color) ? (t1Color === "red" ? "blue" : "red") : t2Color;

    state.teams = [
        { name: t1Name, color: t1Color, score: 0 },
        { name: t2Name, color: finalT2Color, score: 0 }
    ];
    state.currentTurn = 0;
    state.flippedCards = [];
    state.matchedPairs = 0;
    state.isBoardLocked = false;

    const selectedCategoryKey = document.getElementById("inputCategory").value;
    const categoryData = SONG_CATEGORIES[selectedCategoryKey];
    const categorySongs = categoryData ? categoryData.songs : [];

    const maxAvailable = Math.min(requestedPairs, categorySongs.length, MAX_PAIRS);
    state.totalPairs = Math.max(maxAvailable, 0);
    const selectedSongs = shuffleArray(categorySongs).slice(0, maxAvailable);

    const deck = [];
    selectedSongs.forEach((song) => {
        const [startA, startB] = pickTwoRandomStarts(song);
        deck.push({ ...song, uniqueId: `${song.id}_a`, startTime: startA, matchedBy: null });
        deck.push({ ...song, uniqueId: `${song.id}_b`, startTime: startB, matchedBy: null });
    });
    state.cards = shuffleArray(deck);

    document.getElementById("setupOverlay").classList.add("hidden");
    document.getElementById("scoreboard").classList.remove("hidden");
    updateScoreboardUI();
    renderBoard();
}

function renderBoard() {
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";

    const total = state.cards.length;
    let cols = 4;
    let rows = Math.ceil(total / cols);

    if (total <= 6) {
        cols = 3;
        rows = Math.ceil(total / cols);
    } else if (total <= 12) {
        cols = 4;
        rows = 3;
    } else if (total <= 16) {
        cols = 4;
        rows = 4;
    } else if (total <= 20) {
        cols = 5;
        rows = 4;
    } else {
        cols = 6;
        rows = Math.ceil(total / cols);
    }

    board.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    board.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
    board.className = "w-full max-w-5xl h-full max-h-[760px] grid gap-2 sm:gap-3";

    state.cards.forEach((card, index) => {
        const cardWrapper = document.createElement("div");
        cardWrapper.className = "w-full h-full min-h-0 perspective-1000 cursor-pointer";
        cardWrapper.onclick = () => handleCardClick(index);

        cardWrapper.innerHTML = `
            <div id="card-lift-${index}" class="card-lift w-full h-full">
                <div id="card-inner-${index}" class="card-inner rounded-xl sm:rounded-2xl shadow-xl">

                    <!-- CARA INICIAL (TANCADA) -->
                    <div class="card-face card-pattern border-2 border-amber-400/80 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center p-1.5 hover:brightness-110 transition">
                        <div class="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-slate-900/90 border-2 border-amber-400 flex items-center justify-center shadow-inner">
                            <span class="text-lg sm:text-2xl font-black text-amber-400">${index + 1}</span>
                        </div>
                        <span class="mt-1.5 text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-amber-200/90 bg-slate-900/75 px-2 py-0.5 rounded-full">
                            Carta
                        </span>
                    </div>

                    <!-- CARA GIRADA (LILA AMB ALTAVEU/MÚSICA; EL TÍTOL SURT QUAN S'ENCERTA) -->
                    <div id="card-front-${index}" class="card-face card-front bg-purple-600 border-2 border-purple-300 text-white rounded-xl sm:rounded-2xl flex flex-col items-center justify-center p-2 text-center shadow-2xl overflow-hidden">
                        <div id="card-speaker-${index}" class="text-3xl sm:text-4xl mb-0.5">🔊</div>
                        <div id="card-music-badge-${index}" class="text-base sm:text-lg">🎵</div>

                        <!-- Contingut revelat NOMÉS quan s'encerta la parella -->
                        <div id="card-title-${index}" class="hidden font-black text-[11px] sm:text-sm leading-tight line-clamp-2 px-1">
                            ${card.title}
                        </div>
                        <div id="card-artist-${index}" class="hidden text-[9px] sm:text-xs opacity-90 mt-0.5 line-clamp-1">
                            ${card.artist}
                        </div>
                    </div>

                </div>
            </div>
        `;
        board.appendChild(cardWrapper);
    });
}

function playSongSnippet(song, onFinishedCallback) {
    stopAudio();

    const playerBar = document.getElementById("audioPlayerBar");
    const progressBar = document.getElementById("audioProgress");
    playerBar.classList.remove("hidden");
    progressBar.style.width = "0%";

    const audio = new Audio(song.file);
    audio.currentTime = song.startTime || 0;
    state.currentAudio = audio;
    state.onAudioEndCallback = onFinishedCallback;

    audio.play().catch(err => {
        console.warn("No s'ha pogut reproduir l'àudio:", song.file, err);
    });

    const startTime = Date.now();
    state.progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min((elapsed / PLAY_DURATION_MS) * 100, 100);
        progressBar.style.width = `${pct}%`;
    }, 100);

    state.audioTimeout = setTimeout(() => {
        finishCurrentAudio();
    }, PLAY_DURATION_MS);
}

function stopCurrentAudioEarly() {
    finishCurrentAudio();
}

function finishCurrentAudio() {
    const callback = state.onAudioEndCallback;
    stopAudio();
    if (callback) callback();
}

function stopAudioOnly() {
    if (state.currentAudio) {
        state.currentAudio.pause();
        state.currentAudio = null;
    }
    if (state.audioTimeout) {
        clearTimeout(state.audioTimeout);
        state.audioTimeout = null;
    }
    if (state.progressInterval) {
        clearInterval(state.progressInterval);
        state.progressInterval = null;
    }
    state.onAudioEndCallback = null;
    document.getElementById("audioPlayerBar").classList.add("hidden");
}

function stopAudio() {
    if (state.currentAudio) {
        state.currentAudio.pause();
        state.currentAudio = null;
    }
    if (state.audioTimeout) {
        clearTimeout(state.audioTimeout);
        state.audioTimeout = null;
    }
    if (state.progressInterval) {
        clearInterval(state.progressInterval);
        state.progressInterval = null;
    }
    state.onAudioEndCallback = null;
    document.getElementById("audioPlayerBar").classList.add("hidden");
}

function checkForMatch() {
    const [first, second] = state.flippedCards;
    const isMatch = first.card.id === second.card.id;

    if (isMatch) {
        // ENCERT: es pinta del color de l'equip i es revela el nom de la cançó al centre
        const activeTeam = state.teams[state.currentTurn];
        const style = TEAM_STYLES[activeTeam.color];
        
        [first, second].forEach(({ index }) => {
            state.cards[index].matchedBy = state.currentTurn;

            document.getElementById(`card-lift-${index}`).classList.remove("is-lifted");

            const frontEl = document.getElementById(`card-front-${index}`);
            frontEl.className = `card-face card-front ${style.bgCard} border-4 rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-lg transition-colors duration-300`;

            document.getElementById(`card-speaker-${index}`).classList.add("hidden");
            document.getElementById(`card-music-badge-${index}`).classList.add("hidden");

            document.getElementById(`card-title-${index}`).classList.remove("hidden");
            document.getElementById(`card-artist-${index}`).classList.remove("hidden");
        });

        activeTeam.score += 1;
        state.matchedPairs += 1;
        state.flippedCards = [];
        state.isBoardLocked = false;
        updateScoreboardUI();

        if (state.matchedPairs === state.totalPairs) {
            setTimeout(endGame, 800);
        }
    } else {
        // NO ÉS PARELLA: tornen a girar-se cap avall i canvia el torn
        setTimeout(() => {
            [first, second].forEach(({ index }) => {
                document.getElementById(`card-lift-${index}`).classList.remove("is-lifted");
                document.getElementById(`card-inner-${index}`).classList.remove("is-flipped");
            });

            state.flippedCards = [];
            state.currentTurn = state.currentTurn === 0 ? 1 : 0;
            state.isBoardLocked = false;
            updateScoreboardUI();
        }, 1100);
    }
}

function updateScoreboardUI() {
    state.teams.forEach((team, idx) => {
        const cardEl = document.getElementById(`team${idx + 1}Card`);
        const nameEl = document.getElementById(`team${idx + 1}NameDisplay`);
        const scoreEl = document.getElementById(`team${idx + 1}Score`);
        const badgeEl = document.getElementById(`team${idx + 1}TurnBadge`);
        const style = TEAM_STYLES[team.color];

        nameEl.textContent = team.name;
        scoreEl.textContent = team.score;

        const isTurn = state.currentTurn === idx;
        cardEl.className = `flex items-center gap-3 px-4 py-2 rounded-xl border-2 transition-all duration-300 ${style.border} ${style.bgBadge} ${isTurn ? `opacity-100 scale-105 ${style.ring}` : "opacity-45 scale-95"}`;

        if (isTurn) {
            badgeEl.classList.remove("hidden");
        } else {
            badgeEl.classList.add("hidden");
        }
    });
}

function endGame() {
    const [t1, t2] = state.teams;
    const titleEl = document.getElementById("winnerTitle");
    const subEl = document.getElementById("winnerSubtitle");

    if (t1.score > t2.score) {
        titleEl.textContent = `Guanya ${t1.name}! 🎉`;
    } else if (t2.score > t1.score) {
        titleEl.textContent = `Guanya ${t2.name}! 🎉`;
    } else {
        titleEl.textContent = `Empat èpic! 🤝`;
    }

    subEl.textContent = `${t1.name}: ${t1.score} parelles — ${t2.name}: ${t2.score} parelles`;
    document.getElementById("winnerOverlay").classList.remove("hidden");
}