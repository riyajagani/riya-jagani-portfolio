# EmailJS Setup Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Click "Sign Up" (it's FREE!)
3. Verify your email

### Step 2: Add Email Service
1. Go to "Email Services" in dashboard
2. Click "Add New Service"
3. Choose "Gmail" (or your preferred email service)
4. Connect your Gmail account (riyajagani135@gmail.com)
5. Copy the **Service ID** (looks like: `service_abc123`)

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Template Name**: `portfolio_contact`

**Subject**: `New Contact from Portfolio - {{from_name}}`

**Content**:
```
You have a new message from your portfolio!

From: {{from_name}}
Email: {{from_email}}
Source: {{source}}

Message:
{{message}}

---
Sent via Portfolio Contact Form
```

4. Save and copy the **Template ID** (looks like: `template_xyz789`)

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Find "Public Key" section
3. Copy your **Public Key** (looks like: `abcdefghijklmnop`)

### Step 5: Update script.js

Replace these lines in `script.js` (around line 452):

```javascript
// Initialize EmailJS
emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your actual public key

// In the sendEmail function:
const response = await emailjs.send(
    'YOUR_SERVICE_ID',  // Replace with your service ID
    'YOUR_TEMPLATE_ID', // Replace with your template ID
    templateParams
);
```

**Example with real IDs**:
```javascript
// Initialize EmailJS
emailjs.init("abcdefghijklmnop");

// In the sendEmail function:
const response = await emailjs.send(
    'service_abc123',
    'template_xyz789',
    templateParams
);
```

---

## 📋 Complete Code to Add

Replace lines 447-489 in `script.js` with this:

```javascript
// ===== EMAIL FUNCTIONALITY WITH EMAILJS =====

// Initialize EmailJS
emailjs.init("YOUR_PUBLIC_KEY"); // ← Replace with your public key

// Email sending function
async function sendEmail(fromName, fromEmail, message, source) {
    const templateParams = {
        from_name: fromName || 'Portfolio Visitor',
        from_email: fromEmail || 'visitor@portfolio.com',
        message: message || 'Someone clicked to contact you from your portfolio!',
        to_email: 'riyajagani135@gmail.com',
        source: source
    };

    try {
        showToast('📧 Sending email...', 'success');
        
        const response = await emailjs.send(
            'YOUR_SERVICE_ID',  // ← Replace with your service ID
            'YOUR_TEMPLATE_ID', // ← Replace with your template ID
            templateParams
        );

        if (response.status === 200) {
            showToast('✅ Email sent successfully! I\'ll get back to you soon.', 'success');
            return true;
        } else {
            throw new Error('Failed to send email');
        }
    } catch (error) {
        console.error('EmailJS Error:', error);
        showToast('❌ Failed to send email. Please try copying the email address instead.', 'error');
        return false;
    }
}

// Quick contact from header/links
async function handleQuickEmail(e, source) {
    e.preventDefault();
    
    const userMessage = prompt('Enter your message (optional):');
    
    if (userMessage !== null) {
        gsap.to(e.currentTarget, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        
        await sendEmail(
            'Quick Contact',
            'visitor@portfolio.com',
            userMessage || 'I would like to connect with you!',
            source
        );
    }
}

// Apply to header and contact display links
const headerEmailLink = document.getElementById('header-email-link');
const contactEmailDisplay = document.getElementById('contact-email-display');

if (headerEmailLink) {
    headerEmailLink.addEventListener('click', (e) => handleQuickEmail(e, 'header'));
}

if (contactEmailDisplay) {
    contactEmailDisplay.addEventListener('click', (e) => handleQuickEmail(e, 'contact-display'));
}

// Send Email Button
const sendEmailBtn = document.getElementById('send-email-btn');

if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        
        const name = prompt('Your Name:');
        if (!name) return;
        
        const email = prompt('Your Email:');
        if (!email) return;
        
        const message = prompt('Your Message:');
        if (!message) return;
        
        gsap.to(e.currentTarget, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        
        await sendEmail(name, email, message, 'send-button');
    });
}
```

---

## ✅ Testing

After setup:

1. Click email icon in header
2. Enter a test message
3. Check your Gmail inbox (riyajagani135@gmail.com)
4. You should receive the email!

---

## 🎯 How It Works

### Header Email Icon:
```
User clicks → Prompt appears → User enters message → Email sent via EmailJS → You receive email
```

### Large Email Display:
```
User clicks → Prompt appears → User enters message → Email sent via EmailJS → You receive email
```

### Send Email Button:
```
User clicks → Prompts for name, email, message → Email sent via EmailJS → You receive email
```

---

## 💡 Benefits

- ✅ **No email client needed** - works in browser
- ✅ **Direct to your inbox** - emails go straight to you
- ✅ **Free forever** - 200 emails/month free
- ✅ **Reliable** - 99.9% uptime
- ✅ **Easy setup** - 5 minutes total

---

## 🔒 Security

- ✅ Public key is safe to expose (it's meant to be public)
- ✅ EmailJS handles spam protection
- ✅ Rate limiting built-in
- ✅ No backend needed

---

## 📧 Email Format You'll Receive

```
Subject: New Contact from Portfolio - John Doe

You have a new message from your portfolio!

From: John Doe
Email: john@example.com
Source: header

Message:
I'd love to discuss opportunities with you!

---
Sent via Portfolio Contact Form
```

---

## 🚨 Important Notes

1. **Replace ALL placeholders**:
   - `YOUR_PUBLIC_KEY`
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID`

2. **Test before deploying**:
   - Send a test email to yourself
   - Check spam folder if not in inbox

3. **Free tier limits**:
   - 200 emails/month
   - Upgrade if you need more

---

## 🎉 You're Done!

Once you add your EmailJS keys, your portfolio will send emails directly without needing an email client!
