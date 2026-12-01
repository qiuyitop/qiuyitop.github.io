function bindDisclosure() {
    document.querySelectorAll('.pub-links button[aria-controls]').forEach((button) => {
        button.addEventListener('click', () => {
            const panel = document.getElementById(button.getAttribute('aria-controls'));
            if (!panel) {
                return;
            }

            const open = panel.hidden;
            document.querySelectorAll('.blockcontent').forEach((node) => {
                node.hidden = true;
            });
            document.querySelectorAll('.pub-links button[aria-controls]').forEach((node) => {
                node.setAttribute('aria-expanded', 'false');
            });

            panel.hidden = !open;
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });
}

function bindNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.getElementById('nav-links');
    if (!toggle || !links) {
        return;
    }

    toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        links.classList.toggle('is-open', !open);
    });

    links.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            toggle.setAttribute('aria-expanded', 'false');
            links.classList.remove('is-open');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    bindDisclosure();
    bindNavigation();
});
