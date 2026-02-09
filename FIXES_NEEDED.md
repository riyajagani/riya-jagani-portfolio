# Quick Fixes for Portfolio Issues

## Issue 1: Contact Form Not Sending Emails

**Problem**: Emails aren't being sent to riyajagani135@gmail.com

**Solution**: Replace lines 414-491 in `script.js` with this code:

```javascript
// ===== CONTACT FORM WITH FORMSPREE =====
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

// Using Formspree - free and works immediately!
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xanyqgvo';

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Sending... ⏳</span>';
    submitBtn.disabled = true;

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            showToast('Message sent successfully! 🚀 I\\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            gsap.from(formMessage, {
                scale: 0,
                duration: 0.5,
                ease: 'back.out'
            });
        } else {
            showToast('Failed to send. Please try again.', 'error');
        }
    } catch (error) {
        showToast('Error sending message. Email me at riyajagani135@gmail.com', 'error');
    } finally {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
});
```

## Issue 2: Resume Download Not Working

**Problem**: Download resume button doesn't download resume.pdf

**Solution**: Replace lines 600-628 in `script.js` with:

```javascript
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
```

## Issue 3: Remove Light Mode

**Solution**: Delete lines 510-583 in `script.js` (entire theme toggle section)

Then in `index.html`, find line ~65 and remove or hide the theme toggle button:

```html
<!-- Remove this line or add style="display:none" -->
<button id="theme-toggle" class="glass-button p-2 rounded-full" style="display:none">
    <span class="text-xl">🌙</span>
</button>
```

## Issue 4: About Me Section - Add Resume Preview

**Problem**: Big blank box in About Me section

**Solution**: In `index.html`, find the About Me section (around line 110-130) and replace the gradient placeholder with:

```html
<!-- Replace the gradient-bg div with this -->
<div class="w-full md:w-1/3 mb-8 md:mb-0">
    <div class="glass-card p-4">
        <iframe src="resume.pdf" class="w-full h-96 rounded-lg" frameborder="0"></iframe>
        <a href="resume.pdf" download="Riya_Jagani_Resume.pdf" class="block mt-4 text-center text-cyan-400 hover:text-cyan-300 transition-colors">
            📥 Download Resume
        </a>
    </div>
</div>
```

## Issue 5: Update About Me Content

**Solution**: Replace the About Me text (around lines 116-125) with:

```html
<h3 class="text-3xl font-bold mb-4 gradient-text font-outfit">About Me</h3>
<p class="text-lg text-gray-300 mb-4 font-inter leading-relaxed">
    I'm a B.Tech Computer Engineering student at CHARUSAT University with a GPA of 9.01/10.00, passionate about pushing the boundaries of Machine Learning and Full-Stack Development.
</p>
<p class="text-lg text-gray-300 mb-4 font-inter leading-relaxed">
    My journey spans from building semantic segmentation models achieving 84.66% accuracy to developing real-time multi-object tracking systems running at 30 FPS. I've gained hands-on industry experience as a Full-Stack Developer Intern at BrainyBeam InfoTech, where I worked with the MERN stack and Agile methodologies.
</p>
<p class="text-lg text-gray-300 font-inter leading-relaxed">
    Beyond coding, I represent CHARUSAT at national-level badminton tournaments. I'm ranked in the Top 5% for NPTEL's Data Structures course and have completed IBM's comprehensive Machine Learning specialization. I'm always eager to tackle challenging problems and build impactful solutions.
</p>
```

## Issue 6: Add Social Links to Header

**Solution**: In `index.html`, find the navigation section (around line 52-68) and add this before the theme toggle button:

```html
<ul class="hidden md:flex space-x-8 font-inter">
    <li><a href="#home" class="nav-link">Home</a></li>
    <li><a href="#about" class="nav-link">About</a></li>
    <li><a href="#skills" class="nav-link">Skills</a></li>
    <li><a href="#projects" class="nav-link">Projects</a></li>
    <li><a href="#experience" class="nav-link">Experience</a></li>
    <li><a href="resume.pdf" class="nav-link">Resume</a></li>
    <li><a href="#contact" class="nav-link">Contact</a></li>
</ul>

<!-- ADD THIS NEW SECTION -->
<div class="flex items-center space-x-4">
    <a href="https://github.com/riyajagani" target="_blank" class="text-gray-300 hover:text-cyan-400 transition-colors" title="GitHub">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
    </a>
    <a href="https://www.linkedin.com/in/riya-jagani-6834b430a" target="_blank" class="text-gray-300 hover:text-cyan-400 transition-colors" title="LinkedIn">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    </a>
    <a href="mailto:riyajagani135@gmail.com" class="text-gray-300 hover:text-cyan-400 transition-colors" title="Email">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
    </a>
</div>
```

## Summary of Changes

1. **Contact Form**: Now uses Formspree - emails will be sent to riyajagani135@gmail.com
2. **Resume Download**: Both buttons now download `resume.pdf` from root directory
3. **Light Mode**: Removed completely (dark mode only)
4. **About Me Box**: Now shows resume.pdf preview with download link
5. **About Me Content**: Updated with your actual achievements and story
6. **Header Links**: Added GitHub, LinkedIn, and Email icons to navigation

## Important: Place resume.pdf in Root

Make sure you have `resume.pdf` in the same folder as `index.html`!

```
portfolio website/
├── index.html
├── styles.css
├── script.js
├── resume.pdf  ← ADD THIS FILE HERE
└── backend/
```

All changes preserve your existing animations and styling!
