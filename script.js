// помечаем что js работает (для анимации появления)
document.documentElement.classList.add('js');

var burgerBtn = document.getElementById('burgerBtn');
var navMenu = document.getElementById('navMenu');
var designLink = document.querySelector('[data-nav="design"]');
var sections = document.querySelectorAll('.section');
var fades = document.querySelectorAll('.fade');

// бургер
burgerBtn.addEventListener('click', function() {
    var opened = navMenu.classList.toggle('open');
    burgerBtn.classList.toggle('active');
    burgerBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
});

function closeMenu() {
    navMenu.classList.remove('open');
    burgerBtn.classList.remove('active');
    burgerBtn.setAttribute('aria-expanded', 'false');
}

designLink.addEventListener('click', closeMenu);

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) closeMenu();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMenu();
});

// подсветка design когда скроллим по его экранам
var designFamily = ['design', 'process', 'tools', 'why', 'style'];

function updateNav() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = 'home';

    for (var j = 0; j < sections.length; j++) {
        if (sections[j].offsetTop <= pos) current = sections[j].id;
    }

    if (designFamily.indexOf(current) !== -1) {
        designLink.classList.add('active');
    } else {
        designLink.classList.remove('active');
    }
}

window.addEventListener('scroll', updateNav);
updateNav();

// плавное появление блоков
if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
        for (var n = 0; n < entries.length; n++) {
            if (entries[n].isIntersecting) {
                entries[n].target.classList.add('in');
                observer.unobserve(entries[n].target);
            }
        }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    for (var m = 0; m < fades.length; m++) observer.observe(fades[m]);
} else {
    for (var p = 0; p < fades.length; p++) fades[p].classList.add('in');
}