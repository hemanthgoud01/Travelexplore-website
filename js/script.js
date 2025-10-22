// script.js - shared across pages

// Set footer year on all pages
document.addEventListener('DOMContentLoaded', () => {
    const year = new Date().getFullYear();
    document.querySelectorAll('[id^="currentYear"]').forEach(el => el.textContent = year);

    // active nav highlighting: match link href to current filename
    try {
        const links = document.querySelectorAll('nav a.nav-link');
        const path = window.location.pathname.split('/').pop() || 'index.html';
        links.forEach(a => {
            const href = a.getAttribute('href');
            if (!href) return;
            const withoutQuery = href.split('?')[0];
            if (withoutQuery === path) {
                a.classList.add('active');
            } else {
                a.classList.remove('active');
            }
        });
    } catch (e) { /* ignore */ }

    // Smooth scroll for same-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Destination autofill on booking page
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const place = urlParams.get('place') || urlParams.get('destination');
        if (place) {
            const destInput = document.querySelector('#destination');
            if (destInput) destInput.value = decodeURIComponent(place);
        }
    } catch (err) { /* ignore */ }

    // Simple dark mode using localStorage
    const darkToggleButtons = document.querySelectorAll('#darkToggle');
    const applyDark = (on) => {
        if (on) document.body.classList.add('dark');
        else document.body.classList.remove('dark');
        darkToggleButtons.forEach(b => b.textContent = on ? 'Light' : 'Dark');
    };
    const saved = localStorage.getItem('travelexplore-dark') === 'true';
    applyDark(saved);
    darkToggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const on = !document.body.classList.contains('dark');
            localStorage.setItem('travelexplore-dark', on);
            applyDark(on);
        });
    });

    // Form validation (Bootstrap 5 style)
    (function () {
        const forms = document.querySelectorAll('form');
        Array.prototype.slice.call(forms).forEach(function (form) {
            form.addEventListener('submit', function (event) {
                // for the contact & booking forms we require validation
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                    form.classList.add('was-validated');
                } else {
                    // allow normal submit to success page — booking uses GET to success.html in this demo
                    // For contact form, prevent actual submit (since there's no backend) and show a toast-like alert
                    if (form.id === 'contactForm') {
                        event.preventDefault();
                        event.stopPropagation();
                        showAlert('Thank you! Your message has been received.', 'success');
                        form.reset();
                        form.classList.remove('was-validated');
                    }
                }
            }, false);
        });
    })();

    // Optional helper: show temporary alerts
    function showAlert(message, type = 'info') {
        const wrapper = document.createElement('div');
        wrapper.className = `alert alert-${type} position-fixed top-0 end-0 m-3 shadow`;
        wrapper.style.zIndex = 1080;
        wrapper.innerHTML = `${message}`;
        document.body.appendChild(wrapper);
        setTimeout(() => wrapper.classList.add('fade'), 20);
        setTimeout(() => wrapper.remove(), 3600);
    }
});
