# EmailJS Setup Guide for Contact Form

Your portfolio now has **two methods** for handling contact form submissions:

## 🔄 Current Method: Mailto Link (Active Now)
- ✅ **Works immediately** - No setup required
- ✅ Opens user's default email client
- ✅ Pre-fills your email, subject, and message
- ⚠️ Requires user to have email client configured

## 🚀 Recommended Method: EmailJS (Better UX)

EmailJS sends emails directly from your website without a backend server!

### Step 1: Create Free EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account (300 emails/month free)
3. Verify your email address

### Step 2: Add Email Service
1. Go to **Email Services** in dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred provider)
4. Connect your Gmail account (riyajagani135@gmail.com)
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to **Email Templates** in dashboard
2. Click **Create New Template**
3. Use this template:

**Template Name:** `portfolio_contact`

**Subject:** `New Portfolio Message from {{from_name}}`

**Content:**
```
You have a new message from your portfolio!

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Sent from your portfolio website
```

4. Copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `AbCdEfGhIjKlMnOp`)

### Step 5: Update Your Portfolio

Open `script.js` and update lines 421-425:

```javascript
const EMAILJS_CONFIG = {
    serviceID: 'service_abc123',      // Your Service ID
    templateID: 'template_xyz789',    // Your Template ID
    publicKey: 'AbCdEfGhIjKlMnOp'     // Your Public Key
};
```

### Step 6: Enable EmailJS

In `script.js`, find line 428 and **uncomment** it:

```javascript
// Before:
// emailjs.init(EMAILJS_CONFIG.publicKey);

// After:
emailjs.init(EMAILJS_CONFIG.publicKey);
```

### Step 7: Switch to EmailJS Method

In `script.js`, find the contact form handler (around line 448):

**Comment out** the mailto method (lines 453-471):
```javascript
/*
// Method 2: Mailto fallback (current method)
const subject = encodeURIComponent(`Portfolio Contact from ${formData.from_name}`);
... (rest of mailto code)
*/
```

**Uncomment** the EmailJS method (lines 448-462):
```javascript
// Before:
/*
const response = await emailjs.send(
    EMAILJS_CONFIG.serviceID,
    EMAILJS_CONFIG.templateID,
    formData
);
...
*/

// After:
const response = await emailjs.send(
    EMAILJS_CONFIG.serviceID,
    EMAILJS_CONFIG.templateID,
    formData
);
...
```

### Step 8: Test It!
1. Open your portfolio
2. Fill out the contact form
3. Click "Send Message"
4. Check your email (riyajagani135@gmail.com)
5. You should receive the message!

## 📊 Comparison

| Feature | Mailto (Current) | EmailJS (Recommended) |
|---------|------------------|----------------------|
| Setup Time | 0 minutes | 10 minutes |
| User Experience | Opens email client | Stays on website |
| Success Rate | Depends on email client | 99%+ |
| Mobile Friendly | ⚠️ Sometimes | ✅ Always |
| Professional | ⚠️ Basic | ✅ Very |
| Free Tier | Unlimited | 300/month |

## 🎯 Why EmailJS is Better

1. **Better UX**: Users stay on your website
2. **Higher Success Rate**: Works even if user doesn't have email client
3. **Professional**: Looks more polished
4. **Tracking**: See delivery status in EmailJS dashboard
5. **Mobile Friendly**: Works perfectly on all devices

## 🔒 Security Note

Your EmailJS public key is safe to expose in frontend code. It only allows sending emails through your configured template to your email address.

## 💡 Pro Tips

1. **Test First**: Use your personal email to test before going live
2. **Spam Folder**: Check spam folder for first few emails
3. **Auto-Reply**: Set up auto-reply template in EmailJS (optional)
4. **Rate Limiting**: EmailJS automatically prevents spam
5. **Analytics**: Check EmailJS dashboard for delivery stats

## 🆘 Troubleshooting

### "Failed to send message"
- Check your Service ID, Template ID, and Public Key
- Make sure you initialized EmailJS: `emailjs.init()`
- Check browser console for errors

### "Emails not arriving"
- Check spam folder
- Verify email service is connected in EmailJS dashboard
- Test with EmailJS dashboard's "Send Test Email"

### "Quota exceeded"
- Free tier: 300 emails/month
- Upgrade to paid plan or use mailto fallback

## 🎉 You're Done!

Once configured, your contact form will:
- ✅ Send emails directly to riyajagani135@gmail.com
- ✅ Show success message on website
- ✅ Work on all devices
- ✅ Look professional
- ✅ Track delivery status

---

**Current Status**: Using mailto fallback (works but basic)
**Recommended**: Set up EmailJS (10 minutes for much better UX)

**Questions?** Check EmailJS docs: https://www.emailjs.com/docs/
