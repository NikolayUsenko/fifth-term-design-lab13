
import './styles/main.scss';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Регистрация ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Настройки по умолчанию
gsap.defaults({
    duration: 0.8,
    ease: 'power3.out'
});

// Проверка системных настроек анимации
const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

// Импорт анимаций
if (!prefersReduced) {
    import('./animations/hero.js');
    import('./animations/scroll.js');
}
