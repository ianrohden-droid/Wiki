document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('main .page');
    const backTop = document.getElementById('backTop');
    const themeToggle = document.getElementById('themeToggle');

    function setActiveSection(id) {
        sections.forEach(section => {
            section.classList.toggle('active', section.id === id);
        });

        links.forEach(link => {
            link.classList.toggle('active', link.dataset.target === id);
        });
    }

    links.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const target = this.dataset.target;
            setActiveSection(target);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    window.addEventListener('scroll', function () {
        backTop.classList.toggle('visible', window.scrollY > 280);
    });

    backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function loadTheme() {
        const storedTheme = localStorage.getItem('wiki-theme');
        if (storedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            themeToggle.textContent = 'Claro';
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
            themeToggle.textContent = 'Escuro';
        }
    }

    themeToggle.addEventListener('click', function () {
        const isDark = document.body.classList.toggle('dark-mode');
        document.body.classList.toggle('light-mode', !isDark);
        themeToggle.textContent = isDark ? 'Claro' : 'Escuro';
        localStorage.setItem('wiki-theme', isDark ? 'dark' : 'light');
    });

    loadTheme();
});