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
        'AI/ML Enthusiast',
        'Full Stack Developer'
    ],
    projectData: {
        1: {
            title: 'LeukoScan – AI-Based Leukemia Detection System',
            description: 'AI-powered leukemia classification system with confidence validation and outcome analytics.',
            tech: ['PERN Stack', 'Python', 'scikit-learn', 'XGBoost', 'Tailwind CSS', 'JWT'],
            metrics: [
                { label: 'Role', value: 'Full Stack AI' },
                { label: 'Status', value: 'Ongoing' },
                { label: 'Stack', value: 'PERN + Python' }
            ],
            outcome: 'Developed an accurate classification system with comprehensive confidence validation for medical analytics.',
            github: 'https://github.com/riyajagani'
        },
        2: {
            title: 'Satellite Ground Prediction & Land Segmentation',
            description: 'Built semantic segmentation model for land-cover classification using DeepLabV3+ architecture with EfficientNet-B3 backbone.',
            tech: ['Python', 'PyTorch', 'DeepLabV3+', 'EfficientNet-B3', 'Computer Vision'],
            metrics: [
                { label: 'Accuracy', value: '84.66%' },
                { label: 'mIoU', value: '0.582' },
                { label: 'Training', value: 'GPU' }
            ],
            outcome: 'Achieved robust multi-class land cover classification from satellite imagery with high accuracy.',
            github: 'https://github.com/riyajagani/Satellite-Image-Segmentation'
        },
        3: {
            title: 'Real-Time Multi-Object Tracking',
            description: 'Implemented pedestrian tracking system on MOT datasets combining YOLOv8 for object detection and BoT-SORT algorithm for robust multi-object tracking.',
            tech: ['YOLOv8', 'BoT-SORT', 'OpenCV'],
            metrics: [
                { label: 'MOTA', value: '55.6%' },
                { label: 'FPS', value: '30' },
                { label: 'Dataset', value: 'MOT' }
            ],
            outcome: 'Achieved 55.6% MOTA at 30 FPS with robust tracking across occlusions and complex scenarios.',
            github: 'https://github.com/riyajagani/Multi-Object-Tracking-in-MOT15-Using-YOLOv8x-with-Enhanced-ByteTrack-Integration-'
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

// lenis controlled by gsap.ticker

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
gsap.to('#scroll-progress', {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0
    }
});

// ===== NAVBAR SCROLL EFFECT =====
ScrollTrigger.create({
    trigger: document.body,
    start: '100px top',
    onEnter: () => document.getElementById('navbar').classList.add('scrolled'),
    onLeaveBack: () => document.getElementById('navbar').classList.remove('scrolled')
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

// ===== BACKGROUND PATHS ANIMATION =====
function createFloatingPaths(position, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "w-full h-full text-slate-950 dark:text-white");
    svg.setAttribute("viewBox", "0 0 696 316");
    svg.setAttribute("fill", "none");
    
    for (let i = 0; i < 36; i++) {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const d = `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`;
        
        path.setAttribute("d", d);
        path.setAttribute("stroke", "currentColor");
        path.setAttribute("stroke-width", 0.5 + i * 0.03);
        path.setAttribute("stroke-opacity", 0.1 + i * 0.03);
        path.setAttribute("pathLength", "1");
        
        path.style.strokeDasharray = "1 1";
        path.style.strokeDashoffset = "0.7"; 
        path.style.opacity = "0.6";
        
        svg.appendChild(path);
        
        const duration = 20 + Math.random() * 10;
        
        gsap.to(path, {
            strokeDashoffset: "+=-1", 
            duration: duration,
            repeat: -1,
            ease: "none",
            scrollTrigger: {
                trigger: "#home",
                start: "top bottom",
                end: "bottom top",
                toggleActions: "play pause resume pause"
            }
        });
        
        gsap.to(path, {
            opacity: 0.3,
            duration: duration / 2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            scrollTrigger: {
                trigger: "#home",
                start: "top bottom",
                end: "bottom top",
                toggleActions: "play pause resume pause"
            }
        });
    }
    
    container.appendChild(svg);
}

// Initialize floating paths
createFloatingPaths(1, "floating-paths-1");
createFloatingPaths(-1, "floating-paths-2");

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
        document.documentElement.classList.add('dark');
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
        document.documentElement.classList.remove('dark');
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
const downloadResumeBtn = document.getElementById('download-resume');
if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const link = document.createElement('a');
        link.href = 'resume.pdf';
        link.download = 'Riya_Jagani_Resume.pdf';
        link.click();

        showToast('Downloading resume... 📄', 'success');
    });
}

// Download button in Resume section
const downloadResumeBtnSection = document.getElementById('download-resume-btn');
if (downloadResumeBtnSection) {
    downloadResumeBtnSection.addEventListener('click', (e) => {
        e.preventDefault();

        const link = document.createElement('a');
        link.href = 'resume.pdf';
        link.download = 'Riya_Jagani_Resume.pdf';
        link.click();

        showToast('Downloading resume... 📄', 'success');
    });
}


// ===== PARALLAX EFFECT ON SCROLL (REMOVED: floating-element doesn't exist) =====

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

// ===== HERO AND LOADING ANIMATION =====
const initHero = () => {
    // Generate hero title letters first to match 21st dev prompt
    const title = "Riya Jagani";
    const words = title.split(" ");
    const heroTitleContainer = document.getElementById("hero-title-words");
    const letterAnimConfig = [];
    
    if (heroTitleContainer) {
        words.forEach((word, wordIndex) => {
            const wordSpan = document.createElement("span");
            wordSpan.className = "inline-block mr-4 last:mr-0 text-neutral-900 dark:text-white";
            word.split("").forEach((letter, letterIndex) => {
                const letterSpan = document.createElement("span");
                // Applying the Tailwind styling for letters from the requested React component
                letterSpan.className = "inline-block text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-700/80 dark:from-white dark:to-white/80";
                letterSpan.innerHTML = letter === " " ? "&nbsp;" : letter;
                wordSpan.appendChild(letterSpan);
                
                // Save config for gsap animation (matching Framer Motion delay)
                letterAnimConfig.push({
                    el: letterSpan,
                    delay: wordIndex * 0.1 + letterIndex * 0.03
                });
            });
            heroTitleContainer.appendChild(wordSpan);
        });
    }

    gsap.to('body', { opacity: 1, duration: 0.5 });
    
    // Fade in the hero section overall
    gsap.to('#hero-animated-content', { opacity: 1, duration: 2 });
    
    // Spring animation for letters
    letterAnimConfig.forEach(item => {
        gsap.fromTo(item.el, 
            { y: 100, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 1.2, 
                delay: item.delay,
                ease: "elastic.out(1, 0.5)" // Emulates framer motion spring
            }
        );
    });

    const tl = gsap.timeline();
    tl.from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.8 })
      .from('.cta-buttons', { y: 20, opacity: 0, duration: 0.6, ease: 'back.out' }, '-=0.4');
};

// Initialize immediately since script is deferred/at end of body
initHero();
