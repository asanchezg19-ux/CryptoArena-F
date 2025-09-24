document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeLogo = document.getElementById('theme-logo');

    // Función para inicializar las partículas con una configuración dada
    function initParticles(particleColor, lineColor) {
        if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
            particlesJS("particles-js", {
                "particles": {
                    "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                    "color": { "value": particleColor },
                    "shape": { "type": "circle", "stroke": { "width": 0, "color": "#000000" } },
                    "opacity": { "value": 0.5, "random": false },
                    "size": { "value": 3, "random": true },
                    "line_linked": { "enable": true, "distance": 150, "color": lineColor, "opacity": 0.4, "width": 1 },
                    "move": { "enable": true, "speed": 6, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
                },
                "interactivity": {
                    "detect_on": "canvas",
                    "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } },
                    "modes": { "grab": { "distance": 400, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
                },
                "retina_detect": true
            });
        }
    }

    // Función para aplicar el tema y manejar la lógica de las partículas y el logo
    const applyTheme = (theme) => {
        const particlesCanvas = document.getElementById('particles-js');

        if (theme === 'light') {
            body.classList.add('light-mode');
            // REMOVIDO: No cambiar texto del botón ya que ahora usa iconos CSS
            if (themeLogo) themeLogo.src = 'logoclaro.png';
            if (particlesCanvas) {
                particlesCanvas.remove();
                const newParticlesCanvas = document.createElement('div');
                newParticlesCanvas.id = 'particles-js';
                document.body.prepend(newParticlesCanvas);
                initParticles("#000000", "#333333");
            }
        } else {
            body.classList.remove('light-mode');
            // REMOVIDO: No cambiar texto del botón ya que ahora usa iconos CSS
            if (themeLogo) themeLogo.src = 'logooscuro.png';
            if (particlesCanvas) {
                particlesCanvas.remove();
                const newParticlesCanvas = document.createElement('div');
                newParticlesCanvas.id = 'particles-js';
                document.body.prepend(newParticlesCanvas);
                initParticles("#00ff88", "#8a2be2");
            }
        }
    };

    // Al cargar la página, aplica el tema guardado
    const savedTheme = sessionStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        applyTheme('dark');
        if (document.getElementById('particles-js')) {
             initParticles("#00ff88", "#8a2be2");
        }
    }

    // Manejar el clic del botón de alternar
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            applyTheme(newTheme);
            sessionStorage.setItem('theme', newTheme);
        });
    }
});