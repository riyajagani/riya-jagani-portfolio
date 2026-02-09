// ===== IMPROVED EMAIL FUNCTIONALITY =====

// Improved Send Email Functionality
function handleEmailClick(e, source) {
    e.preventDefault();

    const email = 'riyajagani135@gmail.com';
    const subject = 'Hello from your Portfolio';
    const body = 'Hi Riya,\n\nI came across your portfolio and would love to connect!\n\n';

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show feedback
    showToast('📧 Opening your email client...', 'success');

    // Add visual feedback
    gsap.to(e.currentTarget, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
}

// Apply to all email links
const headerEmailLink = document.getElementById('header-email-link');
const contactEmailDisplay = document.getElementById('contact-email-display');
const sendEmailBtn = document.getElementById('send-email-btn');

if (headerEmailLink) {
    headerEmailLink.addEventListener('click', (e) => handleEmailClick(e, 'header'));
}

if (contactEmailDisplay) {
    contactEmailDisplay.addEventListener('click', (e) => handleEmailClick(e, 'contact-display'));
}

if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', (e) => handleEmailClick(e, 'send-button'));
}
