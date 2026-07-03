// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'horizontal',
    gestureOrientation: 'horizontal',
    smoothWheel: true,
    smoothTouch: false,
    touchMultiplier: 2
});

// Integrate Lenis with RAF
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Calculate total scroll width
function setScrollWidth() {
    const scrollContainer = document.querySelector('.scroll-container');
    const cards = document.querySelectorAll('.video-card');
    const totalWidth = Array.from(cards).reduce((width, card) => {
        const style = window.getComputedStyle(card);
        const marginRight = parseFloat(style.marginRight);
        return width + card.offsetWidth + marginRight;
    }, 0);
    
    scrollContainer.style.width = `${totalWidth}px`;
}

// Custom cursor
const cursor = document.createElement('div');
cursor.className = 'cursor';
document.body.appendChild(cursor);

// Update cursor position
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.2
    });
});

// Video cards animation
const videoCards = document.querySelectorAll('.video-card');
videoCards.forEach((card, index) => {
    // Play/pause videos on hover
    const video = card.querySelector('video');
    card.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
        video.play();
    });
    card.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
        video.pause();
    });

    // 3D rotation effect
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.5,
            ease: 'power2.out'
        });
    });

    // Reset rotation on mouse leave
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Horizontal scroll animations
function setupScrollAnimations() {
    const scrollContainer = document.querySelector('.scroll-container');
    
    // Initial setup for cards
    videoCards.forEach((card, index) => {
        gsap.set(card, {
            opacity: 0,
            scale: 0.8,
            x: index * 100
        });
    });

    // Create a horizontal scroll animation
    gsap.to(scrollContainer, {
        x: () => -(scrollContainer.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: scrollContainer,
            pin: true,
            scrub: 1,
            end: () => "+=" + scrollContainer.scrollWidth,
            invalidateOnRefresh: true
        }
    });

    // Animate cards as they come into view
    videoCards.forEach((card) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: "left center",
                end: "right center",
                horizontal: true,
                scrub: true
            },
            opacity: 1,
            scale: 1,
            duration: 1
        });
    });
}

// Initialize
setScrollWidth();
setupScrollAnimations();

// Handle window resize
window.addEventListener('resize', () => {
    setScrollWidth();
    ScrollTrigger.refresh();
});
