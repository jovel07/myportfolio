document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.querySelector('.nav-menu');
    var overlay = document.querySelector('.nav-overlay');

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            menu.classList.toggle('active');
            if (overlay) overlay.classList.toggle('active');
            // change aria-expanded for accessibility
            var expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', (!expanded).toString());
        });

        // close menu when a link is clicked (mobile)
        menu.addEventListener('click', function (e) {
            if (e.target.tagName === 'A' && menu.classList.contains('active')) {
                menu.classList.remove('active');
                if (overlay) overlay.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        // clicking overlay closes menu
        if (overlay) {
            overlay.addEventListener('click', function () {
                menu.classList.remove('active');
                overlay.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        }
    }
});
