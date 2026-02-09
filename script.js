// ============================================
// RIYA JAGANI PORTFOLIO - JAVASCRIPT
// Cinematic Animations & Interactions
// ============================================

// ===== CONFIGURATION =====
const CONFIG = {
    API_URL: 'http://localhost:5000/api',
    EMAIL: 'riyajagani135@gmail.com',
    PHONE: '+91 9328795530',
    LINKEDIN: 'https://www.linkedin.com/in/riya-jagani-6834b430a',
    GITHUB: 'https://github.com/riyajagani',
    rotatingTexts: [
        'Computer Engineering Student',
        'Full-Stack Developer',
        'Machine Learning Engineer',
        'Deep Learning Enthusiast',
        'Competitive Badminton Player',
        'Problem Solver'
    ],
    projectData: {
        1: {
            title: 'Satellite Ground Prediction & Land Segmentation',
            description: 'Built semantic segmentation model for land-cover classification using DeepLabV3+ architecture with EfficientNet-B3 backbone. Implemented data augmentation, custom loss functions, and GPU training for optimal performance.',
            tech: ['Python', 'PyTorch', 'DeepLabV3+', 'EfficientNet-B3', 'Computer Vision', 'GPU Training'],
            metrics: [
                { label: 'Accuracy', value: '84.66%' },
                { label: 'mIoU', value: '0.582' },
                { label: 'Training', value: 'GPU-Accelerated' }
            ],
            outcome: 'Successfully built a robust semantic segmentation model achieving 84.66% accuracy and 0.582 mIoU for multi-class land cover classification from satellite imagery.',
            github: 'https://github.com/riyajagani/Satellite-Image-Segmentation'
        },
        2: {
            title: 'Real-Time Multi-Object Tracking',
            description: 'Implemented pedestrian tracking system on MOT datasets combining YOLOv8 for object detection and BoT-SORT algorithm for robust multi-object tracking. Optimized for real-time performance with advanced tracking features.',
            tech: ['YOLOv8', 'BoT-SORT', 'OpenCV', 'Python', 'Deep Learning', 'Computer Vision'],
            metrics: [
                { label: 'MOTA', value: '55.6%' },
                { label: 'FPS', value: '30' },
                { label: 'Dataset', value: 'MOT Challenge' }
            ],
            outcome: 'Achieved 55.6% MOTA (Multiple Object Tracking Accuracy) at 30 FPS with robust tracking across occlusions and complex scenarios.',
            github: 'https://github.com/riyajagani/Multi-Object-Tracking-in-MOT15-Using-YOLOv8x-with-Enhanced-ByteTrack-Integration-'
        },
        3: {
            title: 'SugamProducts — E-Commerce Website',
            description: 'Built a client-based e-commerce platform with comprehensive product and order management system. Implemented backend logic for product listings, order tracking, and designed modular, maintainable components for scalability.',
            tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Backend Development'],
            metrics: [
                { label: 'Type', value: 'Client-Based' },
                { label: 'Features', value: 'Product & Order Mgmt' },
                { label: 'Architecture', value: 'Modular Design' }
            ],
            outcome: 'Complete full-stack e-commerce solution with product catalog, order management, and modular backend architecture for easy maintenance and scalability.',
            github: 'https://github.com/riyajagani/Sugam_Products'
        }
    }
};

// ===== SMOOTH SCROLLING WITH LENIS =====
const lenis = new Lenis({
    duration: 0.8,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smooth: true,
    smoothTouch: false,
    touchMultiplier: 1.5,
    infinite: false,
    wheelMultiplier: 1,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ===== GSAP SETUP =====
gsap.registerPlugin(ScrollTrigger);

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('custom-cursor');
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursor.style.opacity = '1';
    cursorGlow.style.opacity = '0.5';

    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });

    gsap.to(cursorGlow, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.3
    });
});

// Magnetic button effect
document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 1.5, duration: 0.3 });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, duration: 0.3 });
    });

    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5
        });
    });
});

// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scroll-progress');
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== ROTATING TEXT ANIMATION =====
const rotatingText = document.getElementById('rotating-text');
let textIndex = 0;

function rotateText() {
    const text = CONFIG.rotatingTexts[textIndex];

    gsap.to(rotatingText, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        onComplete: () => {
            rotatingText.textContent = text;
            gsap.to(rotatingText, {
                opacity: 1,
                y: 0,
                duration: 0.5
            });
        }
    });

    textIndex = (textIndex + 1) % CONFIG.rotatingTexts.length;
}

// Start rotation
rotateText();
setInterval(rotateText, 3000);

// ===== THREE.JS PARTICLE BACKGROUND =====
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('three-container').appendChild(renderer.domElement);

// Create particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x00d9ff,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

camera.position.z = 3;

// Mouse movement effect
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// Animation loop
function animateParticles() {
    requestAnimationFrame(animateParticles);

    particlesMesh.rotation.x += 0.0005;
    particlesMesh.rotation.y += 0.0005;

    // Mouse parallax
    particlesMesh.rotation.x += mouseY * 0.00005;
    particlesMesh.rotation.y += mouseX * 0.00005;

    renderer.render(scene, camera);
}

animateParticles();

// Resize handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ===== SCROLL ANIMATIONS =====

// Fade in sections
gsap.utils.toArray('.glass-card').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });
});

// Skill cards stagger
gsap.from('.skill-card', {
    scrollTrigger: {
        trigger: '#skills',
        start: 'top 70%'
    },
    opacity: 0,
    y: 50,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out'
});

// Project cards with tilt
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.3,
            transformPerspective: 1000
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5
        });
    });
});

// Timeline animation
gsap.from('.timeline-item', {
    scrollTrigger: {
        trigger: '#experience',
        start: 'top 70%'
    },
    opacity: 0,
    x: (index) => index % 2 === 0 ? -100 : 100,
    stagger: 0.3,
    duration: 1,
    ease: 'power3.out'
});

// Counter animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));

    ScrollTrigger.create({
        trigger: counter,
        start: 'top 80%',
        onEnter: () => {
            gsap.to(counter, {
                innerText: target,
                duration: 2,
                snap: { innerText: 1 },
                ease: 'power1.out'
            });
        }
    });
});

// ===== PROJECT MODAL =====
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-project');
        const project = CONFIG.projectData[projectId];

        if (project) {
            showProjectModal(project);
        }
    });
});

function showProjectModal(project) {
    const metricsHTML = project.metrics.map(m => `
        <div class="stat">
            <span class="stat-value">${m.value}</span>
            <span class="stat-label">${m.label}</span>
        </div>
    `).join('');

    const techHTML = project.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');

    modalBody.innerHTML = `
        <h2 class="text-4xl font-bold mb-4 gradient-text">${project.title}</h2>
        <p class="text-lg text-gray-300 mb-6">${project.description}</p>
        
        <h3 class="text-2xl font-bold mb-3">Technologies Used</h3>
        <div class="flex flex-wrap gap-2 mb-6">
            ${techHTML}
        </div>
        
        <h3 class="text-2xl font-bold mb-3">Key Metrics</h3>
        <div class="flex flex-wrap gap-6 mb-6">
            ${metricsHTML}
        </div>
        
        <h3 class="text-2xl font-bold mb-3">Outcome</h3>
        <p class="text-lg text-gray-300 mb-6">${project.outcome}</p>
        
        <a href="${project.github}" target="_blank" class="magnetic-btn primary-btn">
            <span>View on GitHub</span>
            <div class="btn-glow"></div>
        </a>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('active');
}

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
});

modal.querySelector('.modal-overlay').addEventListener('click', () => {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
});

// ===== COPY EMAIL BUTTON =====
const copyEmailBtn = document.getElementById('copy-email-btn');

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = 'riyajagani135@gmail.com';

        try {
            await navigator.clipboard.writeText(email);
            showToast('📋 Email copied to clipboard!', 'success');

            // Change button text temporarily
            const originalText = copyEmailBtn.querySelector('span').innerHTML;
            copyEmailBtn.querySelector('span').innerHTML = '✓ Copied!';

            setTimeout(() => {
                copyEmailBtn.querySelector('span').innerHTML = originalText;
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = email;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);

            showToast('📋 Email copied to clipboard!', 'success');
        }
    });
}



// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, 3000);
}

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('theme-toggle');
let isDark = true;

themeToggle.addEventListener('click', () => {
    isDark = !isDark;

    const body = document.body;
    const root = document.documentElement;

    if (isDark) {
        // Dark mode (default) - Sleek midnight theme
        body.style.background = '#000000';
        root.style.setProperty('--color-bg-dark', '#000000');
        root.style.setProperty('--color-bg-darker', '#0a0a0a');
        themeToggle.innerHTML = '<span class="text-xl">🌙</span>';

        // Update glass cards for dark mode
        document.querySelectorAll('.glass-card').forEach(card => {
            card.style.background = 'rgba(255, 255, 255, 0.03)';
            card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            card.style.boxShadow = '';
        });

        // Update navbar
        const navbar = document.getElementById('navbar');
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';

        // Reset text colors
        document.querySelectorAll('.text-gray-300, .text-gray-400').forEach(el => {
            el.style.color = '';
        });

    } else {
        // Light mode - Premium daylight theme
        body.style.background = 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
        root.style.setProperty('--color-bg-dark', '#ffffff');
        root.style.setProperty('--color-bg-darker', '#f8f9fa');
        themeToggle.innerHTML = '<span class="text-xl">☀️</span>';

        // Update glass cards for light mode
        document.querySelectorAll('.glass-card').forEach(card => {
            card.style.background = 'rgba(255, 255, 255, 0.7)';
            card.style.borderColor = 'rgba(0, 0, 0, 0.1)';
            card.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        });

        // Update navbar
        const navbar = document.getElementById('navbar');
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';

        // Update text colors for better readability
        document.querySelectorAll('.text-gray-300, .text-gray-400').forEach(el => {
            el.style.color = '#4a5568';
        });
    }

    // Smooth transition animation
    gsap.to(body, {
        opacity: 0.95,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
            gsap.to(body, { opacity: 1, duration: 0.1 });
        }
    });

    // Animate theme toggle button
    gsap.fromTo(themeToggle,
        { scale: 1, rotation: 0 },
        { scale: 1.2, rotation: 360, duration: 0.5, ease: 'back.out' }
    );
});

// ===== SMOOTH SCROLL TO ANCHORS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            lenis.scrollTo(target, {
                offset: -80,
                duration: 1.5
            });
        }
    });
});

// ===== DOWNLOAD RESUME =====
document.getElementById('download-resume').addEventListener('click', (e) => {
    e.preventDefault();

    const link = document.createElement('a');
    link.href = 'resume.pdf';
    link.download = 'Riya_Jagani_Resume.pdf';
    link.click();

    showToast('Downloading resume... 📄', 'success');
});

// Download button in Resume section
document.getElementById('download-resume-btn').addEventListener('click', (e) => {
    e.preventDefault();

    const link = document.createElement('a');
    link.href = 'resume.pdf';
    link.download = 'Riya_Jagani_Resume.pdf';
    link.click();

    showToast('Downloading resume... 📄', 'success');
});


// ===== PARALLAX EFFECT ON SCROLL =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    document.querySelectorAll('.floating-element').forEach((el, index) => {
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== FORM INPUT ANIMATIONS =====
document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', function () {
        gsap.to(this, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    input.addEventListener('blur', function () {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// ===== CONSOLE MESSAGE =====
console.log('%c🚀 Welcome to Riya Jagani\'s Portfolio!', 'color: #00d9ff; font-size: 20px; font-weight: bold;');
console.log('%cB.Tech Computer Engineering @ CHARUSAT (GPA: 9.01/10.00)', 'color: #8b5cf6; font-size: 14px;');
console.log('%cFull-Stack Developer | ML Engineer | Competitive Badminton Player', 'color: #06b6d4; font-size: 14px;');
console.log('%cBuilt with ❤️ using Vanilla JS, GSAP, and Three.js', 'color: #10b981; font-size: 12px;');

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    gsap.to('body', {
        opacity: 1,
        duration: 0.5
    });

    // Animate hero elements
    const tl = gsap.timeline();
    tl.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    })
        .from('.hero-subtitle', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.cta-buttons .magnetic-btn', {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 0.6,
            ease: 'back.out'
        }, '-=0.4');
});
