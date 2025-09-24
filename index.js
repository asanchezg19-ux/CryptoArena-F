document.addEventListener('DOMContentLoaded', () => {
    const enterArenaButton = document.getElementById('enter-arena-button');
    const gameCatalog = document.getElementById('game-catalog');
    const gameListContainer = gameCatalog ? gameCatalog.querySelector('.game-list') : null;

    // Lógica para el botón "¡Entra a la Arena!"
    if (enterArenaButton) {
        enterArenaButton.addEventListener('click', (e) => {
            e.preventDefault();
            enterArenaButton.style.display = 'none';
            gameCatalog.classList.remove('game-catalog-hidden');
            gameCatalog.classList.add('game-catalog-visible');
            loadGamesIntoCatalog(gameListContainer);
        });
    }

    // Función para cargar los juegos en el catálogo
    function loadGamesIntoCatalog(container) {
        if (!container) return;
        container.innerHTML = `
            <a href="#" class="game-card" id="ping-pong-game-card">
            <div class="game-icon ping-pong-icon">
                <div class="paddle left-paddle"></div>
                <div class="paddle right-paddle"></div>
                <div class="ball"></div>
            </div>
            <h4>Pin Pong</h4>
            </a>
            <a href="cartamayor.html" class="game-card" id="carta-mayor-game-card">
            <div class="game-icon carta-mayor-icon">
                <div class="card back-card"></div>
                <div class="card front-card"></div>
            </div>
            <h4>Carta Mayor</h4>
            </a>
            <a href="#" class="game-card" id="ruleta-game-card">
            <div class="game-icon ruleta-icon">
                <div class="wheel">
                <div class="wheel-center"></div>
                </div>
            </div>
            <h4>Ruleta</h4>
            </a>
            <a href="#" class="game-card" id="raspa-gana-game-card">
            <div class="game-icon raspa-gana-icon">
                <div class="scratch-card">
                <div class="scratch-overlay"></div>
                <div class="prize-text">$$$</div>
                </div>
            </div>
            <h4>Raspa y Gana</h4>
            </a>
        `;
    }
});