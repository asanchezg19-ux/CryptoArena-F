/* Juego Carta Mayor — versión: CPU reparte 2 cartas y jugador elige una
   - Ranks: 2..10,J(11),Q(12),K(13),A(14)
   - Jugador elige 1 carta, se compara contra la otra.
   - Puntaje acumulado: +1 si gana la carta elegida. Guardado en localStorage.
*/

document.addEventListener('DOMContentLoaded', () => {
    // Elementos
    const enterBtn = document.getElementById('enter-arena-button');
    const gameCatalog = document.getElementById('game-catalog');
    const gameArea = document.getElementById('game-area');
    const cartaCard = document.getElementById('carta-mayor-game-card');

    const drawBtn = document.getElementById('draw-button');
    const nextBtn = document.getElementById('next-round-button');
    const resetBtn = document.getElementById('reset-scores-button');

    const playerCardInner = document.getElementById('player-card-inner');
    const cpuCardInner = document.getElementById('cpu-card-inner');
    const playerScoreValue = document.getElementById('player-score-value');
    const cpuScoreValue = document.getElementById('cpu-score-value');
    const roundResult = document.getElementById('round-result');
    const historyList = document.getElementById('history-list');

    // Datos estáticos de cartas
    const suits = [
        { sym: '♥', color: 'red' },
        { sym: '♦', color: 'red' },
        { sym: '♣', color: 'black' },
        { sym: '♠', color: 'black' }
    ];
    const ranks = [
        { label: '2', value: 2 }, { label: '3', value: 3 }, { label: '4', value: 4 },
        { label: '5', value: 5 }, { label: '6', value: 6 }, { label: '7', value: 7 },
        { label: '8', value: 8 }, { label: '9', value: 9 }, { label: '10', value: 10 },
        { label: 'J', value: 11 }, { label: 'Q', value: 12 }, { label: 'K', value: 13 },
        { label: 'A', value: 14 }
    ];

    // Estado / almacenamiento
    const storageKeys = {
        player: 'cartaMayor_playerScore',
        cpu: 'cartaMayor_cpuScore',
        rounds: 'cartaMayor_roundHistory'
    };

    // Inicialización
    function getScore(key) {
        const v = localStorage.getItem(key);
        return v ? parseInt(v, 10) : 0;
    }
    function setScore(key, val) { localStorage.setItem(key, String(val)); }

    function loadStateToUI() {
        playerScoreValue.textContent = getScore(storageKeys.player);
        cpuScoreValue.textContent = getScore(storageKeys.cpu);
        loadHistoryToUI();
    }

    function addHistory(entry) {
        let arr = JSON.parse(localStorage.getItem(storageKeys.rounds) || "[]");
        arr.unshift(entry);
        if (arr.length > 10) arr = arr.slice(0,10);
        localStorage.setItem(storageKeys.rounds, JSON.stringify(arr));
        loadHistoryToUI();
    }

    function loadHistoryToUI() {
        const arr = JSON.parse(localStorage.getItem(storageKeys.rounds) || "[]");
        historyList.innerHTML = '';
        if (arr.length === 0) {
            historyList.innerHTML = '<li>No hay rondas jugadas.</li>';
            return;
        }
        arr.forEach(it => {
            const li = document.createElement('li');
            li.textContent = `${it.date} — Elegida: ${it.player} vs Otra: ${it.cpu} → ${it.result}`;
            historyList.appendChild(li);
        });
    }

    // Logica de repartir carta aleatoria
    function randomCard() {
        const r = ranks[Math.floor(Math.random() * ranks.length)];
        const s = suits[Math.floor(Math.random() * suits.length)];
        return { rank: r, suit: s };
    }

    // Mostrar carta
    function renderCard(el, card) {
        el.classList.remove('back');
        el.classList.add('revealed', 'flip');
        el.textContent = `${card.rank.label}${card.suit.sym}`;
        el.style.color = card.suit.color === 'red' ? '#e30d0d' : '#111';
        setTimeout(() => { el.classList.remove('flip'); }, 600);
    }

    function resetCardDisplays() {
        [playerCardInner, cpuCardInner].forEach(el => {
            el.classList.remove('revealed','flip');
            el.classList.add('back');
            el.textContent = '?';
            el.style.color = '';
        });
    }

    // Estado de cartas de ronda
    let cartasRonda = [];

    // Eventos UI
    enterBtn && enterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        enterBtn.style.display = 'none';
        gameCatalog.classList.remove('game-catalog-hidden');
        gameCatalog.classList.add('game-catalog-visible');
        const cardLink = document.getElementById('carta-mayor-game-card');
        if (cardLink) cardLink.click();
    });

    cartaCard && cartaCard.addEventListener('click', (e) => {
        e.preventDefault();
        gameArea.classList.remove('game-area-hidden');
        gameArea.classList.add('game-area-visible');
        loadStateToUI();
    });

    drawBtn.addEventListener('click', () => {
        drawBtn.disabled = true;
        resetBtn.disabled = true;

        // repartir 2 cartas
        const c1 = randomCard();
        let c2 = randomCard();
        while (c2.rank.value === c1.rank.value && c2.suit.sym === c1.suit.sym) {
            c2 = randomCard();
        }
        cartasRonda = [c1, c2];

        // mostrar opciones al jugador (sin revelar valores)
        resetCardDisplays();
        roundResult.textContent = 'Elige una carta';
        playerCardInner.textContent = 'Carta 1';
        cpuCardInner.textContent = 'Carta 2';

        playerCardInner.onclick = () => resolverRonda(0);
        cpuCardInner.onclick = () => resolverRonda(1);
    });

    function resolverRonda(indiceElegido) {
        const cartaElegida = cartasRonda[indiceElegido];
        const cartaNoElegida = cartasRonda[indiceElegido === 0 ? 1 : 0];

        renderCard(playerCardInner, cartasRonda[0]);
        renderCard(cpuCardInner, cartasRonda[1]);

        const now = new Date();
        const dateStr = now.toLocaleString();

        if (cartaElegida.rank.value > cartaNoElegida.rank.value) {
            roundResult.textContent = '¡Ganaste la ronda 🎉!';
            const newP = getScore(storageKeys.player) + 1;
            setScore(storageKeys.player, newP);
            playerScoreValue.textContent = newP;
            addHistory({ date: dateStr, player: `${cartaElegida.rank.label}${cartaElegida.suit.sym}`, cpu: `${cartaNoElegida.rank.label}${cartaNoElegida.suit.sym}`, result: 'Jugador' });
        } else if (cartaElegida.rank.value < cartaNoElegida.rank.value) {
            roundResult.textContent = 'Perdiste la ronda 😵';
            const newC = getScore(storageKeys.cpu) + 1;
            setScore(storageKeys.cpu, newC);
            cpuScoreValue.textContent = newC;
            addHistory({ date: dateStr, player: `${cartaElegida.rank.label}${cartaElegida.suit.sym}`, cpu: `${cartaNoElegida.rank.label}${cartaNoElegida.suit.sym}`, result: 'CPU' });
        } else {
            roundResult.textContent = 'Empate 🤝 (sin puntos)';
            addHistory({ date: dateStr, player: `${cartaElegida.rank.label}${cartaElegida.suit.sym}`, cpu: `${cartaNoElegida.rank.label}${cartaNoElegida.suit.sym}`, result: 'Empate' });
        }

        // limpiar clicks
        playerCardInner.onclick = null;
        cpuCardInner.onclick = null;

        nextBtn.style.display = 'inline-block';
        drawBtn.style.display = 'none';
        drawBtn.disabled = false;
        resetBtn.disabled = false;
    }

    nextBtn.addEventListener('click', () => {
        resetCardDisplays();
        roundResult.textContent = '—';
        nextBtn.style.display = 'none';
        drawBtn.style.display = 'inline-block';
    });

    resetBtn.addEventListener('click', () => {
        if (!confirm('¿Deseas resetear los puntajes acumulados?')) return;
        localStorage.removeItem(storageKeys.player);
        localStorage.removeItem(storageKeys.cpu);
        localStorage.removeItem(storageKeys.rounds);
        loadStateToUI();
        resetCardDisplays();
        roundResult.textContent = 'Puntajes reseteados';
    });

    // Primera carga
    loadStateToUI();
});