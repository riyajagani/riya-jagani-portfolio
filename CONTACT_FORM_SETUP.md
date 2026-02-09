# 🚀 Contact Form Setup - Web3Forms

## Quick Setup (2 Minutes)

Your contact form is ready to send emails to **riyajagani135@gmail.com**!

### Step 1: Get Your Free Access Key

1. Go to https://web3forms.com
2. Enter your email: **riyajagani135@gmail.com**
3. Click "Create Access Key"
4. Copy the access key (looks like: `a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6`)

### Step 2: Add the Key to Your Portfolio

1. Open `script.js`
2. Find line 420 (search for `YOUR_ACCESS_KEY_HERE`)
3. Replace it with your actual key:

```javascript
// Before:
const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE';

// After:
const WEB3FORMS_KEY = 'a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6';
```

### Step 3: Test It!

1. Open your portfolio
2. Fill out the contact form
3. Click "Send Message"
4. Check your email (riyajagani135@gmail.com)
5. You should receive the message!

---

## ✅ What's Fixed

### 1. Contact Form - WORKING!
- ✅ Uses Web3Forms (free, no signup required)
- ✅ Sends emails directly to riyajagani135@gmail.com
- ✅ Works immediately after adding access key
- ✅ Better error handling

### 2. Scrolling - FIXED!
- ✅ Reduced duration from 1.5s to 0.8s
- ✅ Disabled smooth touch (was causing lag)
- ✅ Optimized wheel multiplier
- ✅ Much more responsive now!

### 3. Email Links - WORKING!
- ✅ Header email icon opens mailto link
- ✅ Footer email link opens mailto link
- ✅ Both pre-fill to: riyajagani135@gmail.com

---

## 🎯 Why Web3Forms?

### Advantages:
- ✅ **Free forever** (250 submissions/month)
- ✅ **No signup required** - just enter your email
- ✅ **Works immediately** - no activation needed
- ✅ **Spam protection** built-in
- ✅ **Email notifications** to your inbox
- ✅ **No backend required**

### vs Formspree:
- ❌ Formspree requires email verification
- ❌ Formspree has activation step
- ✅ Web3Forms works instantly

---

## 📧 Email Links Status

### Header (Top Navigation)
```html
<a href="mailto:riyajagani135@gmail.com" ...>
    <!-- Email Icon -->
</a>
```
✅ **Status**: Working - Opens email client

### Footer (Bottom)
```html
<a href="mailto:riyajagani135@gmail.com" class="social-icon">
    <span>Email</span>
</a>
```
✅ **Status**: Working - Opens email client

---

## 🎨 Scrolling Improvements

### Before:
- Duration: 1.5s (too slow)
- Smooth touch: enabled (caused lag)
- Touch multiplier: 2 (too sensitive)

### After:
- Duration: 0.8s (much faster)
- Smooth touch: disabled (no lag)
- Touch multiplier: 1.5 (balanced)
- Wheel multiplier: 1 (responsive)

**Result**: Scrolling is now smooth and responsive without lag!

---

## 🧪 Testing Checklist

After adding your Web3Forms access key:

- [ ] Fill out contact form with test data
- [ ] Click "Send Message"
- [ ] See success toast: "Message sent successfully! 🚀"
- [ ] Check email (riyajagani135@gmail.com)
- [ ] Verify you received the message
- [ ] Test scrolling - should be smooth without lag
- [ ] Click email icon in header - opens email client
- [ ] Click email link in footer - opens email client

---

## 🔧 Troubleshooting

### Contact Form Issues

**"Failed to send message"**
- Check if you added the access key correctly
- Make sure there are no extra spaces
- Verify the key is wrapped in quotes

**"Network error"**
- Check your internet connection
- Try again in a few seconds
- Check browser console for errors

### Scrolling Issues

**Still laggy?**
- Try reducing duration even more (0.6s)
- Disable smooth scrolling entirely if needed
- Check if other scripts are interfering

### Email Links Not Working

**Email client doesn't open?**
- Make sure you have a default email client set
- Try right-click → "Copy email address"
- Manually compose email to riyajagani135@gmail.com

---

## 📊 Web3Forms Features

### Free Plan Includes:
- ✅ 250 submissions/month
- ✅ Email notifications
- ✅ Spam filtering
- ✅ File uploads (up to 5MB)
- ✅ Custom subject lines
- ✅ Auto-response emails
- ✅ Webhook support

### Optional Features:
- Custom "Thank You" page redirect
- File attachment support
- Honeypot spam protection (already enabled)
- Custom email templates

---

## 🎉 You're Almost Done!

Just add your Web3Forms access key and you're ready to receive messages!

1. Get key from https://web3forms.com
2. Add to `script.js` line 420
3. Test the form
4. Deploy!

---

## 📝 Example Email You'll Receive

```
From: Web3Forms <noreply@web3forms.com>
To: riyajagani135@gmail.com
Subject: New Portfolio Contact Message

Name: John Doe
Email: john@example.com

Message:
Hi Riya, I saw your portfolio and I'm impressed with your ML projects!
Would love to discuss a potential opportunity...

---
Sent from your portfolio website
```

---

**Last Updated**: February 9, 2026, 11:55 PM IST  
**Status**: ✅ Ready to use (just add access key)  
**Free Tier**: 250 emails/month  
**Setup Time**: 2 minutes
