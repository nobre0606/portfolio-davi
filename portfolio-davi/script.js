document.addEventListener("DOMContentLoaded", () => {
    // NAVBAR SCROLL
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // TRIM TOGGLE
    const toggle = document.getElementById('trimToggle');
    const trims = [1, 2, 3];
    const trimContents = Object.fromEntries(
        trims.map((n) => [n, document.getElementById(`trim${n}-content`)])
    );

    if (toggle && trims.every((n) => trimContents[n])) {
        const trimLabels = toggle.querySelectorAll('.trim-label[data-trim]');

        const trimFromHash = () => {
            const match = window.location.hash.match(/^#trim([123])$/);
            return match ? Number(match[1]) : null;
        };

        const initialTrim = trimFromHash();
        if (initialTrim) {
            showTrim(initialTrim);
        }

        window.addEventListener('hashchange', () => {
            const targetTrim = trimFromHash();
            if (targetTrim) {
                showTrim(targetTrim);
            }
        });

        trimLabels.forEach((btn) => {
            btn.addEventListener('click', () => {
                showTrim(Number(btn.dataset.trim));
            });
        });

        function showTrim(num) {
            toggle.dataset.activeTrim = String(num);

            trimLabels.forEach((btn) => {
                btn.classList.toggle('trim-label--active', Number(btn.dataset.trim) === num);
            });

            trims.forEach((n) => {
                const content = trimContents[n];
                const items = document.querySelectorAll(`.trim${n}-item`);
                const isActive = n === num;

                if (isActive) {
                    content.style.display = 'block';
                    // força reflow para animação
                    void content.offsetWidth;
                    content.classList.add('trim-content--active');
                } else {
                    content.classList.remove('trim-content--active');
                    content.style.display = 'none';
                }

                items.forEach((el) => {
                    el.style.display = isActive ? 'block' : 'none';
                });
            });
        }
    }

    // SMOOTH SCROLL PARA SEÇÕES DA NAVBAR
    const navLinks = document.querySelectorAll('.menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const hash = link.getAttribute('href');
            // Deixa o hashchange lidar com a troca de trimestre e extras
            if (hash === '#trim1' || hash === '#trim2' || hash === '#trim3' || hash === '#extras') return;
            
            e.preventDefault();
            const sectionName = hash.substring(1); 
            const activeContent = document.querySelector('.trim-content--active');
            
            if (activeContent) {
                let target = activeContent.querySelector('#' + sectionName);
                
                if (!target) {
                    const titleMap = {
                        'ensino-medio': 'Ensino Médio',
                        'humanas': 'Ciências Humanas',
                        'natureza': 'Ciências da Natureza',
                        'matematica': 'Matemática',
                        'linguagens': 'Linguagens',
                        'tecnico': 'Técnico',
                        'modelagem': 'Modelagem de Sistemas',
                        'banco-dados': 'Banco de Dados',
                        'programacao': 'Programação de Aplicativos'
                    };
                    const searchTitle = titleMap[sectionName];
                    if (searchTitle) {
                        const headings = Array.from(activeContent.querySelectorAll('h1, h2'));
                        const heading = headings.find(h => h.textContent.includes(searchTitle));
                        if (heading) {
                            target = heading.parentElement; 
                        }
                    }
                }
                
                if (target) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const topPos = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;
                    window.scrollTo({ top: topPos, behavior: 'smooth' });
                }
            }
        });
    });
});
