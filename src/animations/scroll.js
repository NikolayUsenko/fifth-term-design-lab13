import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 1. REVEAL — появление заголовков
gsap.utils.toArray('.reveal').forEach((element) => {

    gsap.from(element, {
        y: 60,
        opacity: 0,
        duration: 1,

        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });

});

// 2. STAGGER — появление товаров
ScrollTrigger.batch('.product-card', {

    start: 'top 85%',

    onEnter: (batch) => {

        gsap.from(batch, {
            y: 70,
            opacity: 0,
            scale: 0.94,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            clearProps: 'transform'
        });

    }

});

// 3. PIN — горизонтальная секция
gsap.to('.pin-track', {

    xPercent: -75,

    ease: 'none',

    scrollTrigger: {

        trigger: '.pin-section',

        start: 'top top',

        end: '+=2000',

        pin: true,

        scrub: 1,

        invalidateOnRefresh: true,

        markers: false

    }

});

// 4. SCROLL PROGRESS — прогресс скролла
gsap.to('.progress-bar', {

    scaleX: 1,

    ease: 'none',

    scrollTrigger: {

        trigger: document.body,

        start: 'top top',

        end: 'bottom bottom',

        scrub: 0.3

    }

});

// 5. Обновление SCROLLTRIGGER
window.addEventListener('load', () => {

    ScrollTrigger.refresh();

});


// Вывод информации о триггерах в консоль
console.log('ScrollTrigger:', ScrollTrigger.getAll());