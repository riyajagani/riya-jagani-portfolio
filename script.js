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

// ===== RADIAL ORBITAL TIMELINE =====
const timelineProjects = [
  {
    id: 1,
    title: "LeukoScan – AI-Based Leukemia Detection",
    date: "Ongoing",
    content: "AI-powered leukemia classification system utilizing the PERN Stack, Python (scikit-learn, XGBoost), Pandas, and NumPy. Features comprehensive confidence validation, JWT authentication, and interactive outcome analytics.",
    category: "AI/ML",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    relatedIds: [2, 5],
    status: "in-progress",
    energy: 100,
    link: null
  },
  {
    id: 2,
    title: "Satellite Ground Prediction",
    date: "2024",
    content: "Semantic segmentation model for land-cover classification from satellite imagery. Implemented DeepLabV3+ with EfficientNet-B3 backbone in PyTorch, utilizing Albumentations, and achieved 84.66% accuracy and 0.582 mIoU.",
    category: "Deep Learning",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5a3.5 3.5 0 0 1 3.163 5h-6.326A3.5 3.5 0 0 1 12 2.5z"/><path d="m10 10-2.5-2.5"/><path d="m14 10 2.5-2.5"/><circle cx="12" cy="12" r="2"/><path d="M14 14.5 19 20"/><path d="M10 14.5 5 20"/></svg>`,
    relatedIds: [1, 3],
    status: "completed",
    energy: 90,
    link: "https://github.com/riyajagani/Satellite-Image-Segmentation"
  },
  {
    id: 3,
    title: "Real-Time Multi-Object Tracking",
    date: "2024",
    content: "Multi-object tracking (MOT) pipeline integrating YOLOv8 for detection and BoT-SORT for robust tracking on MOT15 datasets. Extracted PyTorch embeddings and evaluated with lapx, achieving 55.6% MOTA at 30 FPS.",
    category: "Computer Vision",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>`,
    relatedIds: [2, 5],
    status: "completed",
    energy: 85,
    link: "https://github.com/riyajagani/Multi-Object-Tracking-in-MOT15-Using-YOLOv8x-with-Enhanced-ByteTrack-Integration-"
  },
  {
    id: 4,
    title: "SugamProducts - E-Commerce",
    date: "2023",
    content: "Scalable food flavoring e-commerce platform built using HTML, CSS, JavaScript, and Firebase for real-time database management and user authentication.",
    category: "Web Dev",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    relatedIds: [],
    status: "completed",
    energy: 70,
    link: "https://github.com/riyajagani/Sugam_Products"
  },
  {
    id: 5,
    title: "3D Object Reconstruction",
    date: "2024",
    content: "3D reconstruction from a single image using deformable implicit representation. Developed with Python, PyTorch, and CUDA to extract high-resolution meshes without explicit voxel grids.",
    category: "3D Graphics",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    relatedIds: [1, 3],
    status: "completed",
    energy: 80,
    link: "https://github.com/riyajagani/3D-Object-Reconstruction"
  }
];

let rotationAngle = 0;
let autoRotate = true;
let expandedItems = {};
let pulseEffect = {};
let orbitAnimationFrame;

function initRadialTimeline() {
    const nodesWrapper = document.getElementById('timeline-nodes');
    const container = document.getElementById('radial-container');
    if (!nodesWrapper) return;
    
    timelineProjects.forEach((item, index) => {
        const isCompleted = item.status === "completed";
        const isProgress = item.status === "in-progress";
        const statusClass = isCompleted ? "text-white bg-black border-white" : isProgress ? "text-black bg-white border-black" : "text-white bg-black/40 border-white/50";
        const statusText = isCompleted ? "COMPLETE" : isProgress ? "IN PROGRESS" : "PENDING";
        
        const nodeDiv = document.createElement('div');
        nodeDiv.className = `absolute timeline-node`;
        nodeDiv.id = `node-${item.id}`;
        
        nodeDiv.innerHTML = `
            <div class="node-pulse absolute rounded-full -inset-1" style="background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%); width: ${item.energy * 0.5 + 56}px; height: ${item.energy * 0.5 + 56}px; left: -${(item.energy * 0.5) / 2}px; top: -${(item.energy * 0.5) / 2}px;"></div>
            
            <div class="node-icon-wrapper w-14 h-14 rounded-full flex items-center justify-center bg-black text-white border-2 border-white/40 shadow-lg relative z-20">
                ${item.icon}
            </div>
            
            <div class="node-title absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] md:text-xs font-semibold tracking-wider text-white/70 z-20">
                ${item.title.substring(0, 15)}...
            </div>
            
            <div class="card-dropdown hidden absolute top-32 left-1/2 -translate-x-1/2 w-[280px] md:w-72 rounded-xl text-left z-50 text-white overflow-visible opacity-0 transform translate-y-4 transition-all duration-300 pointer-events-none">
                <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-6 bg-white/50"></div>
                <div class="p-4 border-b border-white/10">
                    <div class="flex justify-between items-center mb-2">
                        <span class="px-2 py-0.5 rounded-full border text-[10px] font-bold tracking-wider ${statusClass}">${statusText}</span>
                        <span class="text-[10px] font-mono text-white/50">${item.date}</span>
                    </div>
                    <h3 class="text-sm font-bold text-white mb-1 leading-tight">${item.title}</h3>
                </div>
                <div class="p-4 pt-3">
                    <p class="text-[11px] text-white/80 leading-relaxed mb-4">${item.content}</p>
                    
                    ${item.link ? `
                    <div class="mt-4 pt-3 border-t border-white/10 flex justify-end">
                        <a href="${item.link}" target="_blank" class="inline-flex items-center justify-center rounded-md text-[10px] font-medium transition-colors bg-white text-black hover:bg-neutral-200 h-6 px-3 pointer-events-auto">
                            View Project
                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" class="ml-1" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </a>
                    </div>` : ''}
                </div>
            </div>
        `;
        
        nodeDiv.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleItem(item.id);
        });
        
        nodesWrapper.appendChild(nodeDiv);
    });

    container.addEventListener('click', (e) => {
        if (!e.target.closest('.card-dropdown')) {
            clearSelection();
        }
    });

    updatePositions();
}

function clearSelection() {
    expandedItems = {};
    pulseEffect = {};
    autoRotate = true;
    updateDOM();
}

function toggleItem(id) {
    if (expandedItems[id]) {
        clearSelection();
    } else {
        expandedItems = {};
        expandedItems[id] = true;
        autoRotate = false;
        
        const item = timelineProjects.find(i => i.id === id);
        pulseEffect = {};
        if (item && item.relatedIds) {
            item.relatedIds.forEach(relId => pulseEffect[relId] = true);
        }
        
        centerViewOnNode(id);
    }
    updateDOM();
}

function centerViewOnNode(nodeId) {
    const nodeIndex = timelineProjects.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineProjects.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;
    
    const obj = { angle: rotationAngle };
    const desiredAngle = 270 - targetAngle;
    
    let diff = (desiredAngle - obj.angle) % 360;
    if (diff < -180) diff += 360;
    if (diff > 180) diff -= 360;
    
    gsap.to(obj, {
        angle: obj.angle + diff,
        duration: 0.8,
        ease: "power2.inOut",
        onUpdate: () => {
            rotationAngle = obj.angle;
            updatePositions(false);
        }
    });
}

function updatePositions(increment = true) {
    if (autoRotate && increment) {
        rotationAngle = (rotationAngle + 0.15) % 360;
    }
    
    const isMobile = window.innerWidth < 768;
    const baseRadius = isMobile ? 150 : 280;
    
    timelineProjects.forEach((item, index) => {
        const node = document.getElementById(`node-${item.id}`);
        if (!node) return;
        
        const total = timelineProjects.length;
        const angle = ((index / total) * 360 + rotationAngle) % 360;
        const radian = (angle * Math.PI) / 180;
        
        const radius = baseRadius + (index % 2 === 0 ? 35 : -35);
        
        const x = radius * Math.cos(radian);
        const y = radius * Math.sin(radian);
        
        const zIndex = Math.round(100 + 50 * Math.sin(radian));
        const opacity = Math.max(0.3, Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2)));
        
        const isExpanded = expandedItems[item.id];
        
        gsap.set(node, {
            x: x,
            y: y,
            zIndex: isExpanded ? 200 : zIndex,
            opacity: isExpanded ? 1 : opacity
        });
    });
    
    if (autoRotate || increment) {
        orbitAnimationFrame = requestAnimationFrame(() => updatePositions(true));
    }
}

function updateDOM() {
    timelineProjects.forEach((item) => {
        const node = document.getElementById(`node-${item.id}`);
        if (!node) return;
        
        const isExpanded = expandedItems[item.id];
        const isRelated = pulseEffect[item.id];
        
        const iconWrapper = node.querySelector('.node-icon-wrapper');
        const title = node.querySelector('.node-title');
        const card = node.querySelector('.card-dropdown');
        const pulser = node.querySelector('.node-pulse');
        
        if (isExpanded) {
            iconWrapper.className = "node-icon-wrapper w-14 h-14 rounded-full flex items-center justify-center bg-white text-black border-2 border-white shadow-[0_0_20px_rgba(255,255,255,0.5)] relative z-50 scale-150";
            title.className = "node-title absolute top-24 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold tracking-wider text-white z-50 scale-125 pt-1";
            title.innerHTML = item.title.substring(0, 20) + (item.title.length > 20 ? "..." : "");
            
            card.classList.remove('hidden');
            setTimeout(() => {
                card.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
                card.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
            }, 10);
            
            pulser.classList.remove('animate-pulse');
            pulser.classList.add('hidden');
        } else if (isRelated) {
            iconWrapper.className = "node-icon-wrapper w-14 h-14 rounded-full flex items-center justify-center bg-white/80 text-black border-2 border-white shadow-[0_0_15px_rgba(0,217,255,0.4)] relative z-20 scale-110";
            title.className = "node-title absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold tracking-wider text-white z-20";
            title.innerHTML = item.title.substring(0, 15) + "...";
            
            card.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
            card.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
            setTimeout(() => card.classList.add('hidden'), 300);
            
            pulser.classList.add('animate-pulse', 'duration-1000');
            pulser.classList.remove('hidden');
        } else {
            const hasActive = Object.keys(expandedItems).length > 0;
            const dimClass = hasActive ? "opacity-30" : "";
            
            iconWrapper.className = `node-icon-wrapper w-14 h-14 rounded-full flex items-center justify-center bg-black text-white border-2 border-white/40 shadow-lg relative z-20 ${dimClass}`;
            title.className = `node-title absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] md:text-xs font-semibold tracking-wider text-white/70 z-20 ${dimClass}`;
            title.innerHTML = item.title.substring(0, 15) + "...";
            
            card.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
            card.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
            setTimeout(() => card.classList.add('hidden'), 300);
            
            pulser.classList.remove('animate-pulse', 'duration-1000');
            pulser.classList.remove('hidden');
        }
    });

    if (Object.keys(expandedItems).length === 0 && !autoRotate) {
        autoRotate = true;
        updatePositions(true);
    }
}

if (document.readyState === 'complete') {
    initRadialTimeline();
} else {
    document.addEventListener('DOMContentLoaded', initRadialTimeline);
}

window.addEventListener('resize', () => {
    if (Object.keys(expandedItems).length === 0) {
        updatePositions(false);
    }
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

// Old project modal interactions removed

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
