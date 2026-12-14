
import gsap from 'gsap';

// Создание общего timeline
const heroTimeline = gsap.timeline({
    delay: 0.3,
    defaults: {
        ease: 'power3.out'
    }
});

// 1. Появление бейджа
heroTimeline.from('.hero__badge', {
    y: 30,
    opacity: 0,
    duration: 0.5
});

// 2. Появление заголовка
heroTimeline.from('.hero__title', {
    y: 70,
    opacity: 0,
    duration: 1
}, '-=0.3');

// 3. Появление описания
heroTimeline.from('.hero__text', {
    y: 35,
    opacity: 0,
    duration: 0.7
}, '-=0.5');

// 4. Появление кнопок
heroTimeline.from('.hero__actions .btn', {
    y: 25,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15
}, '-=0.3');

// 5. Появление статистики
heroTimeline.from('.hero__stats div', {
    y: 25,
    opacity: 0,
    stagger: 0.15,
    duration: 0.5
}, '-=0.2');

// 6. Появление изображения
heroTimeline.from('.hero__image', {
    x: 100,
    opacity: 0,
    scale: 0.9,
    duration: 1.2
}, '<');

// 7. Появление плавающего блока
heroTimeline.from('.hero__floating', {
    y: 30,
    opacity: 0,
    duration: 0.5
}, '-=0.4');
